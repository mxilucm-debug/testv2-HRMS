import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { z } from 'zod'
import { requireAuth, requireRole } from '@/lib/middleware'
import { sendEmail } from '@/lib/email'

// Validation schemas
const createAppealSchema = z.object({
  taskSubmissionId: z.string(),
  reason: z.string().min(10, 'Reason must be at least 10 characters long'),
  attachment: z.string().url().optional(),
})

const updateAppealSchema = z.object({
  status: z.enum(['pending', 'approved', 'rejected']),
  reviewedBy: z.string(),
  reviewedAt: z.string().datetime(),
  remarks: z.string().optional(),
}).partial()

// GET /api/appeals - Get appeals
export const GET = requireAuth(async (request: NextRequest, context: { userId: string; userRole: string; workspaceId: string }) => {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const taskSubmissionId = searchParams.get('taskSubmissionId')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const sortBy = searchParams.get('sortBy') || 'createdAt'
    const sortOrder = searchParams.get('sortOrder') || 'desc'

    const where: any = {
      workspaceId: context.workspaceId,
    }

    if (status && status !== 'all') {
      where.status = status
    }

    if (taskSubmissionId && taskSubmissionId !== 'all') {
      where.taskSubmissionId = taskSubmissionId
    }

    // If user is not SUPER_ADMIN, only show appeals they created or are assigned to review
    if (context.userRole !== 'SUPER_ADMIN') {
      where.OR = [
        { userId: context.userId },
        { reviewedBy: context.userId },
      ]
    }

    const [appeals, total] = await Promise.all([
      db.appeal.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            }
          },
          submission: {
            include: {
              task: {
                select: {
                  id: true,
                  title: true,
                  assignee: {
                    select: {
                      id: true,
                      name: true,
                      email: true,
                    }
                  },
                  creator: {
                    select: {
                      id: true,
                      name: true,
                      email: true,
                    }
                  }
                }
              },
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                }
              }
            }
          },
          reviewer: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            }
          },
          workspace: {
            select: {
              id: true,
              name: true,
            }
          }
        },
        orderBy: {
          [sortBy]: sortOrder
        },
        skip: (page - 1) * limit,
        take: limit
      }),
      db.appeal.count({ where })
    ])

    return NextResponse.json({
      success: true,
      data: appeals,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Error fetching appeals:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch appeals' },
      { status: 500 }
    )
  }
})

// POST /api/appeals - Create appeal
export const POST = requireAuth(async (request: NextRequest, context: { userId: string; userRole: string; workspaceId: string }) => {
  try {
    const body = await request.json()
    const { taskSubmissionId, reason, attachment } = createAppealSchema.parse(body)

    // Check if user has permission to appeal this submission
    const submission = await db.taskSubmission.findFirst({
      where: {
        id: taskSubmissionId,
        userId: context.userId,
        workspaceId: context.workspaceId,
      },
      include: {
        task: {
          select: {
            id: true,
            title: true,
            assignee: {
              select: {
                id: true,
                name: true,
                email: true,
              }
            }
          }
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          }
        }
      }
    })

    if (!submission) {
      return NextResponse.json(
        { success: false, error: 'Task submission not found or access denied' },
        { status: 404 }
      )
    }

    // Check if submission is already approved (no appeals for approved submissions)
    if (submission.status === 'approved') {
      return NextResponse.json(
        { success: false, error: 'Cannot appeal an already approved submission' },
        { status: 400 }
      )
    }

    // Check if appeal already exists for this submission
    const existingAppeal = await db.appeal.findFirst({
      where: {
        taskSubmissionId,
        workspaceId: context.workspaceId,
        status: 'pending',
      }
    })

    if (existingAppeal) {
      return NextResponse.json(
        { success: false, error: 'An appeal for this submission is already pending' },
        { status: 400 }
      )
    }

    // Create appeal
    const appeal = await db.appeal.create({
      data: {
        taskSubmissionId,
        userId: context.userId,
        reason,
        attachment,
        workspaceId: context.workspaceId,
        status: 'pending',
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          }
        },
        submission: {
          include: {
            task: {
              select: {
                id: true,
                title: true,
                assignee: {
                  select: {
                    id: true,
                    name: true,
                    email: true,
                  }
                }
              }
            }
          }
        },
        workspace: {
          select: {
            id: true,
            name: true,
          }
        }
      }
    })

    // Notify task assignee about the appeal
    if (submission.task.assignee) {
      const notification = await db.notification.create({
        data: {
          title: 'New Task Appeal Submitted',
          message: `${submission.user.name} has appealed the review of task "${submission.task.title}"`,
          type: 'EMAIL',
          priority: 'HIGH',
          recipientId: submission.task.assignee.id,
          recipientEmail: submission.task.assignee.email,
          workspaceId: context.workspaceId,
          status: 'PENDING',
        }
      })

      // Send email notification
      const emailOptions = {
        to: submission.task.assignee.email,
        subject: `New Appeal for Task: ${submission.task.title}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2>New Task Appeal Submitted</h2>
            <p>Hello ${submission.task.assignee.name},</p>
            <p>${submission.user.name} has appealed the review of task "${submission.task.title}".</p>
            <p><strong>Appeal Reason:</strong></p>
            <blockquote style="background-color: #f8f9fa; padding: 15px; border-left: 4px solid #007bff; margin: 15px 0;">
              ${reason}
            </blockquote>
            <p>Please review the appeal and take appropriate action.</p>
            <p><a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/tasks/appeals" style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block;">Review Appeal</a></p>
            <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
            <p style="color: #666; font-size: 12px;">
              This is an automated message from ${context.workspaceName || 'HRMS'}.<br>
              Please do not reply to this email.
            </p>
          </div>
        `,
        text: `New Appeal for Task: ${submission.task.title}\n\n${submission.user.name} has appealed the review of task "${submission.task.title}".\n\nAppeal Reason:\n${reason}\n\nPlease review the appeal and take appropriate action.`
      }

      await sendEmail(emailOptions)
    }

    // Log the appeal creation
    await db.auditLog.create({
      data: {
        userId: context.userId,
        action: 'CREATE',
        resourceType: 'Appeal',
        resourceId: appeal.id,
        oldValues: JSON.stringify({ action: 'appeal_submitted' }),
        newValues: JSON.stringify({ 
          action: 'appeal_submitted',
          taskSubmissionId,
          reason,
          status: 'pending'
        }),
        workspaceId: context.workspaceId,
      }
    })

    return NextResponse.json({
      success: true,
      data: appeal,
      message: 'Appeal submitted successfully. You will be notified once reviewed.'
    })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Validation failed', details: error.issues },
        { status: 400 }
      )
    }

    console.error('Error creating appeal:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create appeal' },
      { status: 500 }
    )
  }
})