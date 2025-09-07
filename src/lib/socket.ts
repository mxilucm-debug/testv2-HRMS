import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma';

interface AuthenticatedSocket extends Socket {
  userId?: string;
  workspaceId?: string;
}

// Socket.IO connection handler
export function setupSocket(io: Server) {
  // Authentication middleware for Socket.IO
  io.use(async (socket: AuthenticatedSocket, next) => {
    try {
      const token = socket.handshake.auth.token || socket.handshake.headers.authorization;
      
      if (!token) {
        return next(new Error('Authentication error: No token provided'));
      }

      // Verify JWT token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret') as any;
      socket.userId = decoded.userId;
      socket.workspaceId = decoded.workspaceId;
      
      next();
    } catch (err) {
      console.error('Socket authentication error:', err);
      next(new Error('Authentication error: Invalid token'));
    }
  });

  io.on('connection', (socket: AuthenticatedSocket) => {
    console.log(`User connected: ${socket.userId} to workspace: ${socket.workspaceId}`);

    // Join workspace-specific room
    if (socket.workspaceId) {
      socket.join(`workspace:${socket.workspaceId}`);
    }

    // Join user-specific room for private notifications
    if (socket.userId) {
      socket.join(`user:${socket.userId}`);
    }

    // Handle task updates
    socket.on('task:updated', async (data) => {
      try {
        const { taskId, updates } = data;
        
        // Update task in database
        const updatedTask = await prisma.task.update({
          where: { id: taskId },
          data: updates,
          include: {
            assignee: true,
            reporter: true,
            workspace: true,
          },
        });

        // Broadcast to workspace members
        if (socket.workspaceId) {
          io.to(`workspace:${socket.workspaceId}`).emit('task:updated', updatedTask);
        }

        // Send notification to assignee if different from current user
        if (updatedTask.assigneeId && updatedTask.assigneeId !== socket.userId) {
          io.to(`user:${updatedTask.assigneeId}`).emit('notification:new', {
            type: 'task_updated',
            title: 'Task Updated',
            message: `Task "${updatedTask.title}" has been updated`,
            taskId: updatedTask.id,
            timestamp: new Date(),
          });
        }
      } catch (error) {
        console.error('Error handling task update:', error);
        socket.emit('error', { message: 'Failed to update task' });
      }
    });

    // Handle new task creation
    socket.on('task:created', async (data) => {
      try {
        const { task } = data;
        
        // Create task in database
        const newTask = await prisma.task.create({
          data: {
            ...task,
            workspaceId: socket.workspaceId,
            reporterId: socket.userId,
          },
          include: {
            assignee: true,
            reporter: true,
            workspace: true,
          },
        });

        // Broadcast to workspace members
        if (socket.workspaceId) {
          io.to(`workspace:${socket.workspaceId}`).emit('task:created', newTask);
        }

        // Send notification to assignee
        if (newTask.assigneeId) {
          io.to(`user:${newTask.assigneeId}`).emit('notification:new', {
            type: 'task_assigned',
            title: 'New Task Assigned',
            message: `You have been assigned to task "${newTask.title}"`,
            taskId: newTask.id,
            timestamp: new Date(),
          });
        }
      } catch (error) {
        console.error('Error handling task creation:', error);
        socket.emit('error', { message: 'Failed to create task' });
      }
    });

    // Handle development plan updates
    socket.on('development-plan:updated', async (data) => {
      try {
        const { planId, updates } = data;
        
        const updatedPlan = await prisma.developmentPlan.update({
          where: { id: planId },
          data: updates,
          include: {
            employee: true,
            manager: true,
            workspace: true,
            milestones: true,
          },
        });

        if (socket.workspaceId) {
          io.to(`workspace:${socket.workspaceId}`).emit('development-plan:updated', updatedPlan);
        }

        // Notify employee and manager
        if (updatedPlan.employeeId) {
          io.to(`user:${updatedPlan.employeeId}`).emit('notification:new', {
            type: 'development_plan_updated',
            title: 'Development Plan Updated',
            message: `Your development plan has been updated`,
            planId: updatedPlan.id,
            timestamp: new Date(),
          });
        }

        if (updatedPlan.managerId && updatedPlan.managerId !== socket.userId) {
          io.to(`user:${updatedPlan.managerId}`).emit('notification:new', {
            type: 'development_plan_updated',
            title: 'Development Plan Updated',
            message: `A development plan you manage has been updated`,
            planId: updatedPlan.id,
            timestamp: new Date(),
          });
        }
      } catch (error) {
        console.error('Error handling development plan update:', error);
        socket.emit('error', { message: 'Failed to update development plan' });
      }
    });

    // Handle attendance punch in/out
    socket.on('attendance:punch', async (data) => {
      try {
        const { type, location } = data;
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Check if attendance record already exists for today
        const existingAttendance = await prisma.attendance.findFirst({
          where: {
            employeeId: socket.userId!,
            date: today,
          },
        });

        if (type === 'in' && !existingAttendance) {
          // Create new attendance record
          const attendance = await prisma.attendance.create({
            data: {
              employeeId: socket.userId!,
              date: today,
              punchInTime: new Date(),
              punchInLocation: location,
              workspaceId: socket.workspaceId,
            },
            include: {
              employee: {
                include: {
                  user: true,
                },
              },
            },
          });

          // Broadcast to workspace
          if (socket.workspaceId) {
            io.to(`workspace:${socket.workspaceId}`).emit('attendance:punched_in', attendance);
          }

          // Notify manager
          const employee = await prisma.employee.findUnique({
            where: { id: socket.userId },
            include: { manager: true },
          });

          if (employee?.manager?.userId && employee.manager.userId !== socket.userId) {
            io.to(`user:${employee.manager.userId}`).emit('notification:new', {
              type: 'employee_punched_in',
              title: 'Employee Punched In',
              message: `${employee.user.name} has punched in at ${new Date().toLocaleTimeString()}`,
              attendanceId: attendance.id,
              timestamp: new Date(),
            });
          }
        } else if (type === 'out' && existingAttendance && !existingAttendance.punchOutTime) {
          // Update attendance record with punch out
          const attendance = await prisma.attendance.update({
            where: { id: existingAttendance.id },
            data: {
              punchOutTime: new Date(),
              punchOutLocation: location,
              hoursWorked: Math.round((new Date().getTime() - existingAttendance.punchInTime.getTime()) / (1000 * 60 * 60) * 100) / 100,
            },
            include: {
              employee: {
                include: {
                  user: true,
                },
              },
            },
          });

          // Broadcast to workspace
          if (socket.workspaceId) {
            io.to(`workspace:${socket.workspaceId}`).emit('attendance:punched_out', attendance);
          }

          // Notify manager
          const employee = await prisma.employee.findUnique({
            where: { id: socket.userId },
            include: { manager: true },
          });

          if (employee?.manager?.userId && employee.manager.userId !== socket.userId) {
            io.to(`user:${employee.manager.userId}`).emit('notification:new', {
              type: 'employee_punched_out',
              title: 'Employee Punched Out',
              message: `${employee.user.name} has punched out at ${new Date().toLocaleTimeString()}`,
              attendanceId: attendance.id,
              timestamp: new Date(),
            });
          }
        }
      } catch (error) {
        console.error('Error handling attendance punch:', error);
        socket.emit('error', { message: 'Failed to process attendance punch' });
      }
    });

    // Handle leave request updates
    socket.on('leave-request:updated', async (data) => {
      try {
        const { requestId, status, comments } = data;
        
        const updatedLeave = await prisma.leaveRequest.update({
          where: { id: requestId },
          data: {
            status,
            approvedRejectedBy: socket.userId,
            approvedRejectedComments: comments,
          },
          include: {
            employee: {
              include: {
                user: true,
              },
            },
          },
        });

        // Broadcast to workspace
        if (socket.workspaceId) {
          io.to(`workspace:${socket.workspaceId}`).emit('leave-request:updated', updatedLeave);
        }

        // Notify employee
        if (updatedLeave.employeeId) {
          io.to(`user:${updatedLeave.employeeId}`).emit('notification:new', {
            type: 'leave_request_updated',
            title: 'Leave Request ' + status,
            message: `Your leave request has been ${status.toLowerCase()}`,
            leaveRequestId: updatedLeave.id,
            timestamp: new Date(),
          });
        }
      } catch (error) {
        console.error('Error handling leave request update:', error);
        socket.emit('error', { message: 'Failed to update leave request' });
      }
    });

    // Handle shift swap requests
    socket.on('swap-request:created', async (data) => {
      try {
        const { swapRequest } = data;
        
        const newSwapRequest = await prisma.swapRequest.create({
          data: {
            ...swapRequest,
            requestedById: socket.userId,
          },
          include: {
            requestedBy: {
              include: {
                user: true,
              },
            },
            requestedFor: {
              include: {
                user: true,
              },
            },
            shift: {
              include: {
                schedule: true,
              },
            },
          },
        });

        // Notify the employee being requested
        if (newSwapRequest.requestedForId) {
          io.to(`user:${newSwapRequest.requestedForId}`).emit('notification:new', {
            type: 'swap_request_created',
            title: 'Shift Swap Request',
            message: `${newSwapRequest.requestedBy.user.name} wants to swap shifts with you`,
            swapRequestId: newSwapRequest.id,
            timestamp: new Date(),
          });
        }

        // Broadcast to workspace
        if (socket.workspaceId) {
          io.to(`workspace:${socket.workspaceId}`).emit('swap-request:created', newSwapRequest);
        }
      } catch (error) {
        console.error('Error handling swap request creation:', error);
        socket.emit('error', { message: 'Failed to create swap request' });
      }
    });

    // Handle swap request approval/rejection
    socket.on('swap-request:updated', async (data) => {
      try {
        const { requestId, status } = data;
        
        const updatedSwap = await prisma.swapRequest.update({
          where: { id: requestId },
          data: {
            status,
            approvedRejectedBy: socket.userId,
          },
          include: {
            requestedBy: {
              include: {
                user: true,
              },
            },
            requestedFor: {
              include: {
                user: true,
              },
            },
          },
        });

        // Notify both parties
        if (updatedSwap.requestedById) {
          io.to(`user:${updatedSwap.requestedById}`).emit('notification:new', {
            type: 'swap_request_updated',
            title: 'Shift Swap Request ' + status,
            message: `Your shift swap request has been ${status.toLowerCase()}`,
            swapRequestId: updatedSwap.id,
            timestamp: new Date(),
          });
        }

        if (updatedSwap.requestedForId) {
          io.to(`user:${updatedSwap.requestedForId}`).emit('notification:new', {
            type: 'swap_request_updated',
            title: 'Shift Swap Request ' + status,
            message: `A shift swap request you were involved in has been ${status.toLowerCase()}`,
            swapRequestId: updatedSwap.id,
            timestamp: new Date(),
          });
        }

        // Broadcast to workspace
        if (socket.workspaceId) {
          io.to(`workspace:${socket.workspaceId}`).emit('swap-request:updated', updatedSwap);
        }
      } catch (error) {
        console.error('Error handling swap request update:', error);
        socket.emit('error', { message: 'Failed to update swap request' });
      }
    });

    // Handle schedule updates
    socket.on('schedule:updated', async (data) => {
      try {
        const { scheduleId, updates } = data;
        
        const updatedSchedule = await prisma.schedule.update({
          where: { id: scheduleId },
          data: updates,
          include: {
            workspace: true,
            shifts: {
              include: {
                employee: {
                  include: {
                    user: true,
                  },
                },
              },
            },
          },
        });

        // Broadcast to workspace
        if (socket.workspaceId) {
          io.to(`workspace:${socket.workspaceId}`).emit('schedule:updated', updatedSchedule);
        }

        // Notify affected employees
        for (const shift of updatedSchedule.shifts) {
          if (shift.employeeId) {
            io.to(`user:${shift.employeeId}`).emit('notification:new', {
              type: 'schedule_updated',
              title: 'Schedule Updated',
              message: `Your schedule has been updated`,
              scheduleId: updatedSchedule.id,
              timestamp: new Date(),
            });
          }
        }
      } catch (error) {
        console.error('Error handling schedule update:', error);
        socket.emit('error', { message: 'Failed to update schedule' });
      }
    });

    // Handle real-time notifications
    socket.on('notification:mark-read', async (data) => {
      try {
        const { notificationId } = data;
        
        await prisma.notification.update({
          where: { id: notificationId },
          data: { read: true },
        });

        socket.emit('notification:marked-read', { notificationId });
      } catch (error) {
        console.error('Error marking notification as read:', error);
        socket.emit('error', { message: 'Failed to mark notification as read' });
      }
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.userId} from workspace: ${socket.workspaceId}`);
    });
  });

  return io;
}