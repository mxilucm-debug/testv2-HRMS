import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Check if workspace already exists
  let workspace = await prisma.workspace.findFirst({
    where: { name: 'Z.ai HRMS' }
  });

  if (!workspace) {
    workspace = await prisma.workspace.create({
      data: {
        name: 'Z.ai HRMS',
        description: 'Human Resource Management System',
        status: 'ACTIVE',
        settings: {
          workingDays: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'],
          workingHours: { start: '09:00', end: '18:00' },
          timezone: 'Asia/Kolkata',
          currency: 'INR',
          dateFormat: 'DD/MM/YYYY',
          timeFormat: '24H'
        }
      }
    });
  }

  // Create departments
  const departments = await Promise.all([
    prisma.department.create({
      data: {
        name: 'Engineering',
        description: 'Software Development and Engineering',
        workspaceId: workspace.id
      }
    }),
    prisma.department.create({
      data: {
        name: 'Human Resources',
        description: 'Human Resources and Administration',
        workspaceId: workspace.id
      }
    }),
    prisma.department.create({
      data: {
        name: 'Finance',
        description: 'Finance and Accounting',
        workspaceId: workspace.id
      }
    }),
    prisma.department.create({
      data: {
        name: 'Marketing',
        description: 'Marketing and Sales',
        workspaceId: workspace.id
      }
    })
  ]);

  // Create designations
  const designations = await Promise.all([
    prisma.designation.create({
      data: {
        title: 'CEO',
        description: 'Chief Executive Officer',
        level: 10,
        workspaceId: workspace.id
      }
    }),
    prisma.designation.create({
      data: {
        title: 'CTO',
        description: 'Chief Technology Officer',
        level: 9,
        workspaceId: workspace.id
      }
    }),
    prisma.designation.create({
      data: {
        title: 'Engineering Manager',
        description: 'Engineering Team Lead',
        level: 8,
        workspaceId: workspace.id
      }
    }),
    prisma.designation.create({
      data: {
        title: 'Senior Developer',
        description: 'Senior Software Developer',
        level: 7,
        workspaceId: workspace.id
      }
    }),
    prisma.designation.create({
      data: {
        title: 'Developer',
        description: 'Software Developer',
        level: 6,
        workspaceId: workspace.id
      }
    }),
    prisma.designation.create({
      data: {
        title: 'HR Manager',
        description: 'Human Resources Manager',
        level: 8,
        workspaceId: workspace.id
      }
    }),
    prisma.designation.create({
      data: {
        title: 'HR Executive',
        description: 'Human Resources Executive',
        level: 5,
        workspaceId: workspace.id
      }
    }),
    prisma.designation.create({
      data: {
        title: 'Finance Manager',
        description: 'Finance Manager',
        level: 8,
        workspaceId: workspace.id
      }
    }),
    prisma.designation.create({
      data: {
        title: 'Accountant',
        description: 'Accountant',
        level: 5,
        workspaceId: workspace.id
      }
    }),
    prisma.designation.create({
      data: {
        title: 'Marketing Manager',
        description: 'Marketing Manager',
        level: 8,
        workspaceId: workspace.id
      }
    }),
    prisma.designation.create({
      data: {
        title: 'Marketing Executive',
        description: 'Marketing Executive',
        level: 5,
        workspaceId: workspace.id
      }
    })
  ]);

  // Create leave types (only if they don't exist)
  const leaveTypeCodes = ['CL', 'SL', 'PL', 'ML', 'PAL', 'BL'];
  const leaveTypes: any[] = [];
  
  for (const code of leaveTypeCodes) {
    let leaveType = await prisma.leaveType.findFirst({
      where: { code, workspaceId: workspace.id }
    });
    
    if (!leaveType) {
      leaveType = await prisma.leaveType.create({
        data: {
          name: getLeaveTypeName(code),
          description: getLeaveTypeDescription(code),
          code,
          color: getLeaveTypeColor(code),
          isPaid: true,
          maxDays: getLeaveTypeMaxDays(code),
          carryForward: getLeaveTypeCarryForward(code),
          documentsRequired: getLeaveTypeDocumentsRequired(code),
          workspaceId: workspace.id
        }
      });
    }
    leaveTypes.push(leaveType);
  }

  // Helper functions for leave types
  function getLeaveTypeName(code: string) {
    const names: { [key: string]: string } = {
      'CL': 'Casual Leave',
      'SL': 'Sick Leave',
      'PL': 'Privilege Leave',
      'ML': 'Maternity Leave',
      'PAL': 'Paternity Leave',
      'BL': 'Bereavement Leave'
    };
    return names[code] || code;
  }

  function getLeaveTypeDescription(code: string) {
    const descriptions: { [key: string]: string } = {
      'CL': 'Casual leave for personal reasons',
      'SL': 'Leave due to illness',
      'PL': 'Annual leave or privilege leave',
      'ML': 'Maternity leave for female employees',
      'PAL': 'Paternity leave for male employees',
      'BL': 'Leave due to death of family member'
    };
    return descriptions[code] || '';
  }

  function getLeaveTypeColor(code: string) {
    const colors: { [key: string]: string } = {
      'CL': '#3B82F6',
      'SL': '#EF4444',
      'PL': '#10B981',
      'ML': '#EC4899',
      'PAL': '#8B5CF6',
      'BL': '#6B7280'
    };
    return colors[code] || '#6B7280';
  }

  function getLeaveTypeMaxDays(code: string) {
    const maxDays: { [key: string]: number } = {
      'CL': 12,
      'SL': 10,
      'PL': 18,
      'ML': 180,
      'PAL': 15,
      'BL': 7
    };
    return maxDays[code] || 0;
  }

  function getLeaveTypeCarryForward(code: string) {
    const carryForward: { [key: string]: boolean } = {
      'CL': true,
      'SL': false,
      'PL': true,
      'ML': false,
      'PAL': false,
      'BL': false
    };
    return carryForward[code] || false;
  }

  function getLeaveTypeDocumentsRequired(code: string) {
    const documents: { [key: string]: string[] } = {
      'CL': [],
      'SL': ['medical_certificate'],
      'PL': [],
      'ML': ['medical_certificate', 'maternity_certificate'],
      'PAL': ['paternity_certificate'],
      'BL': ['death_certificate']
    };
    return documents[code] || [];
  }

  // Create shifts
  const shifts = await Promise.all([
    prisma.shift.create({
      data: {
        name: 'Day Shift',
        description: 'Day shift (9 AM - 6 PM)',
        startTime: '09:00',
        endTime: '18:00',
        gracePeriod: 15,
        workspaceId: workspace.id
      }
    }),
    prisma.shift.create({
      data: {
        name: 'Night Shift',
        description: 'Night shift (6 PM - 3 AM)',
        startTime: '18:00',
        endTime: '03:00',
        gracePeriod: 15,
        workspaceId: workspace.id
      }
    }),
    prisma.shift.create({
      data: {
        name: 'Rotating Shift',
        description: 'Rotating shift pattern',
        startTime: '08:00',
        endTime: '20:00',
        gracePeriod: 15,
        workspaceId: workspace.id
      }
    })
  ]);

  // Create holidays
  const currentYear = new Date().getFullYear();
  const holidays = await Promise.all([
    prisma.holiday.create({
      data: {
        name: 'New Year\'s Day',
        date: new Date(currentYear, 0, 1),
        description: 'New Year celebration',
        isRecurring: true,
        workspaceId: workspace.id
      }
    }),
    prisma.holiday.create({
      data: {
        name: 'Republic Day',
        date: new Date(currentYear, 0, 26),
        description: 'Indian Republic Day',
        isRecurring: true,
        workspaceId: workspace.id
      }
    }),
    prisma.holiday.create({
      data: {
        name: 'Independence Day',
        date: new Date(currentYear, 7, 15),
        description: 'Indian Independence Day',
        isRecurring: true,
        workspaceId: workspace.id
      }
    }),
    prisma.holiday.create({
      data: {
        name: 'Gandhi Jayanti',
        date: new Date(currentYear, 9, 2),
        description: 'Birth anniversary of Mahatma Gandhi',
        isRecurring: true,
        workspaceId: workspace.id
      }
    }),
    prisma.holiday.create({
      data: {
        name: 'Diwali',
        date: new Date(currentYear, 10, 1), // Approximate date
        description: 'Festival of Lights',
        isRecurring: true,
        workspaceId: workspace.id
      }
    }),
    prisma.holiday.create({
      data: {
        name: 'Christmas',
        date: new Date(currentYear, 11, 25),
        description: 'Christmas celebration',
        isRecurring: true,
        workspaceId: workspace.id
      }
    })
  ]);

  // Create users with hashed passwords
  const hashedPassword = await bcrypt.hash('password123', 12);
  
  // Create base users
  const users = await Promise.all([
    // Super Admin
    prisma.user.create({
      data: {
        email: 'superadmin@zai.com',
        username: 'superadmin',
        password: hashedPassword,
        firstName: 'Super',
        lastName: 'Admin',
        phone: '+919876543210',
        role: 'SUPER_ADMIN',
        status: 'ACTIVE',
        workspaceId: workspace.id,
        departmentId: departments[0].id, // Engineering
        employeeProfile: {
          create: {
            employeeId: 'EMP001',
            dateOfBirth: new Date('1980-01-01'),
            gender: 'MALE',
            joiningDate: new Date('2020-01-01'),
            confirmationDate: new Date('2020-04-01'),
            pfNumber: 'PF123456',
            esiNumber: 'ESI789012',
            panNumber: 'ABCDE1234F',
            aadhaarNumber: '123456789012',
            uanNumber: 'UAN987654321',
            bankAccount: {
              accountNumber: '1234567890',
              ifscCode: 'HDFC0001234',
              bankName: 'HDFC Bank',
              accountHolder: 'Super Admin'
            }
          }
        }
      }
    }),
    // Admin
    prisma.user.create({
      data: {
        email: 'admin@zai.com',
        username: 'admin',
        password: hashedPassword,
        firstName: 'Admin',
        lastName: 'User',
        phone: '+919876543211',
        role: 'ADMIN',
        status: 'ACTIVE',
        workspaceId: workspace.id,
        departmentId: departments[1].id, // HR
        employeeProfile: {
          create: {
            employeeId: 'EMP002',
            dateOfBirth: new Date('1985-03-15'),
            gender: 'MALE',
            joiningDate: new Date('2021-01-15'),
            confirmationDate: new Date('2021-04-15'),
            pfNumber: 'PF234567',
            esiNumber: 'ESI890123',
            panNumber: 'FGHIJ5678K',
            aadhaarNumber: '234567890123',
            uanNumber: 'UAN876543210',
            bankAccount: {
              accountNumber: '2345678901',
              ifscCode: 'ICIC0000567',
              bankName: 'ICICI Bank',
              accountHolder: 'Admin User'
            }
          }
        }
      }
    })
  ]);

  // Create additional users
  const manager = await prisma.user.create({
    data: {
      email: 'manager@zai.com',
      username: 'manager',
      password: hashedPassword,
      firstName: 'Manager',
      lastName: 'User',
      phone: '+919876543212',
      role: 'MANAGER',
      status: 'ACTIVE',
      workspaceId: workspace.id,
      departmentId: departments[0].id, // Engineering
      employeeProfile: {
        create: {
          employeeId: 'EMP003',
          dateOfBirth: new Date('1988-06-20'),
          gender: 'MALE',
          joiningDate: new Date('2022-02-01'),
          confirmationDate: new Date('2022-05-01'),
          reportingToId: users[0].id, // Super admin
          pfNumber: 'PF345678',
          esiNumber: 'ESI901234',
          panNumber: 'KLMNO9012M',
          aadhaarNumber: '345678901234',
          uanNumber: 'UAN765432109',
          bankAccount: {
            accountNumber: '3456789012',
            ifscCode: 'SBI0000890',
            bankName: 'State Bank of India',
            accountHolder: 'Manager User'
          }
        }
      }
    }
  });

  const employee1 = await prisma.user.create({
    data: {
      email: 'employee1@zai.com',
      username: 'employee1',
      password: hashedPassword,
      firstName: 'John',
      lastName: 'Doe',
      phone: '+919876543213',
      role: 'EMPLOYEE',
      status: 'ACTIVE',
      workspaceId: workspace.id,
      departmentId: departments[0].id, // Engineering
      employeeProfile: {
        create: {
          employeeId: 'EMP004',
          dateOfBirth: new Date('1992-09-10'),
          gender: 'MALE',
          joiningDate: new Date('2023-01-10'),
          confirmationDate: new Date('2023-04-10'),
          reportingToId: manager.id, // Manager
          pfNumber: 'PF456789',
          esiNumber: 'ESI012345',
          panNumber: 'PQRST3456P',
          aadhaarNumber: '456789012345',
          uanNumber: 'UAN654321098',
          bankAccount: {
            accountNumber: '4567890123',
            ifscCode: 'AXIS0000123',
            bankName: 'Axis Bank',
            accountHolder: 'John Doe'
          }
        }
      }
    }
  });

  const employee2 = await prisma.user.create({
    data: {
      email: 'employee2@zai.com',
      username: 'employee2',
      password: hashedPassword,
      firstName: 'Jane',
      lastName: 'Smith',
      phone: '+919876543214',
      role: 'EMPLOYEE',
      status: 'ACTIVE',
      workspaceId: workspace.id,
      departmentId: departments[1].id, // HR
      employeeProfile: {
        create: {
          employeeId: 'EMP005',
          dateOfBirth: new Date('1995-12-05'),
          gender: 'FEMALE',
          joiningDate: new Date('2023-03-15'),
          confirmationDate: new Date('2023-06-15'),
          reportingToId: users[1].id, // Admin
          pfNumber: 'PF567890',
          esiNumber: 'ESI123456',
          panNumber: 'UVWX7890Q',
          aadhaarNumber: '567890123456',
          uanNumber: 'UAN543210987',
          bankAccount: {
            accountNumber: '5678901234',
            ifscCode: 'PNB0000456',
            bankName: 'Punjab National Bank',
            accountHolder: 'Jane Smith'
          }
        }
      }
    }
  });

  // Combine all users
  const allUsers = [...users, manager, employee1, employee2];

  // Create leave balances for all users
  const leaveBalances: any[] = [];
  for (const user of allUsers) {
    for (const leaveType of leaveTypes) {
      const balance = await prisma.leaveBalance.create({
        data: {
          userId: user.id,
          leaveTypeId: leaveType.id,
          totalDays: leaveType.maxDays || 0,
          availableDays: leaveType.maxDays || 0,
          carryForwardDays: 0
        }
      });
      leaveBalances.push(balance);
    }
  }

  // Create some sample tasks
  const tasks = await Promise.all([
    prisma.task.create({
      data: {
        title: 'Complete HRMS Development',
        description: 'Complete the HRMS system development with all features',
        priority: 'HIGH',
        status: 'IN_PROGRESS',
        dueDate: new Date('2024-12-31'),
        points: 10,
        workspaceId: workspace.id,
        createdById: allUsers[0].id, // Super admin
        assignedToId: employee1.id, // Employee 1
        departmentId: departments[0].id, // Engineering
        estimatedHours: 40
      }
    }),
    prisma.task.create({
      data: {
        title: 'Update Employee Records',
        description: 'Update employee records with latest information',
        priority: 'MEDIUM',
        status: 'OPEN',
        dueDate: new Date('2024-10-15'),
        points: 5,
        workspaceId: workspace.id,
        createdById: allUsers[1].id, // Admin
        assignedToId: employee2.id, // Employee 2
        departmentId: departments[1].id, // HR
        estimatedHours: 8
      }
    }),
    prisma.task.create({
      data: {
        title: 'Financial Report Generation',
        description: 'Generate monthly financial report',
        priority: 'MEDIUM',
        status: 'COMPLETED',
        dueDate: new Date('2024-09-30'),
        points: 3,
        workspaceId: workspace.id,
        createdById: allUsers[1].id, // Admin
        assignedToId: manager.id, // Manager
        departmentId: departments[2].id, // Finance
        estimatedHours: 4
      }
    })
  ]);

  // Create some sample task submissions
  const taskSubmissions = await Promise.all([
    prisma.taskSubmission.create({
      data: {
        taskId: tasks[0].id,
        userId: employee1.id, // Employee 1
        submission: 'Completed the authentication system and database schema',
        attachments: null,
        hoursSpent: 16,
        status: 'APPROVED',
        points: 8,
        feedback: 'Great work! Keep it up.'
      }
    }),
    prisma.taskSubmission.create({
      data: {
        taskId: tasks[1].id,
        userId: employee2.id, // Employee 2
        submission: 'Updated all employee records with latest information',
        attachments: 'employee_records_update.pdf',
        hoursSpent: 6,
        status: 'UNDER_REVIEW',
        points: null,
        feedback: null
      }
    })
  ]);

  // Create notification templates
  const notificationTemplates = await Promise.all([
    prisma.notificationTemplate.create({
      data: {
        name: 'Task Assigned',
        title: 'New Task Assigned',
        message: 'You have been assigned a new task: {{taskTitle}}',
        type: 'TASK',
        workspaceId: workspace.id,
        variables: ['taskTitle']
      }
    }),
    prisma.notificationTemplate.create({
      data: {
        name: 'Leave Approved',
        title: 'Leave Approved',
        message: 'Your leave request for {{leaveDays}} days has been approved',
        type: 'LEAVE',
        workspaceId: workspace.id,
        variables: ['leaveDays']
      }
    }),
    prisma.notificationTemplate.create({
      data: {
        name: 'Attendance Reminder',
        title: 'Attendance Reminder',
        message: 'Please mark your attendance for today',
        type: 'ATTENDANCE',
        workspaceId: workspace.id,
        variables: []
      }
    })
  ]);

  // Create system configuration
  await prisma.systemConfig.create({
    data: {
      key: 'company_settings',
      value: {
        companyName: 'Z.ai HRMS',
        companyAddress: '123 Tech Park, Bangalore, India',
        companyPhone: '+91-9876543210',
        companyEmail: 'hr@zai.com',
        companyWebsite: 'https://zai.com'
      },
      description: 'Company settings and information',
      workspaceId: workspace.id
    }
  });

  console.log('✅ Database seeded successfully!');
  console.log(`Created ${allUsers.length} users`);
  console.log(`Created ${departments.length} departments`);
  console.log(`Created ${designations.length} designations`);
  console.log(`Created ${leaveTypes.length} leave types`);
  console.log(`Created ${shifts.length} shifts`);
  console.log(`Created ${holidays.length} holidays`);
  console.log(`Created ${tasks.length} tasks`);
  console.log(`Created ${taskSubmissions.length} task submissions`);
  console.log(`Created ${notificationTemplates.length} notification templates`);
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });