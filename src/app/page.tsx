"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"

export default function HomePage() {
  const { toast } = useToast()

  const handleGetStarted = () => {
    toast({
      title: "Welcome to Z.ai HRMS",
      description: "Let's get you started with your HR management system.",
    })
  }

  const handleLearnMore = () => {
    toast({
      title: "Learn More",
      description: "Discover all the features of our comprehensive HRMS solution.",
    })
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to <span className="text-blue-600">Z.ai HRMS</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Comprehensive Human Resource Management System for modern organizations
        </p>
        <div className="flex gap-4 justify-center">
          <Button onClick={handleGetStarted} size="lg" className="px-8">
            Get Started
          </Button>
          <Button onClick={handleLearnMore} variant="outline" size="lg" className="px-8">
            Learn More
          </Button>
        </div>
      </div>

      {/* Features Section */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Badge className="bg-green-100 text-green-800">Employee Management</Badge>
              </CardTitle>
              <CardDescription>
                Manage employee profiles, personal information, and organizational details
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Employee directory and profiles</li>
                <li>• Personal information management</li>
                <li>• Organizational hierarchy</li>
                <li>• Employee onboarding</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Badge className="bg-blue-100 text-blue-800">Task Management</Badge>
              </CardTitle>
              <CardDescription>
                Create, assign, and track tasks with development planning
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Task creation and assignment</li>
                <li>• Development plans</li>
                <li>• Milestone tracking</li>
                <li>• Performance monitoring</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Badge className="bg-purple-100 text-purple-800">Shift Management</Badge>
              </CardTitle>
              <CardDescription>
                Schedule and manage employee shifts with swap requests
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Shift scheduling</li>
                <li>• Shift swap requests</li>
                <li>• Availability management</li>
                <li>• Time tracking</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Badge className="bg-orange-100 text-orange-800">Leave Management</Badge>
              </CardTitle>
              <CardDescription>
                Handle employee leave requests and time off management
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Leave requests</li>
                <li>• Leave balance tracking</li>
                <li>• Approval workflows</li>
                <li>• Holiday management</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Badge className="bg-red-100 text-red-800">Performance Tracking</Badge>
              </CardTitle>
              <CardDescription>
                Monitor employee performance and development progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Performance reviews</li>
                <li>• Goal setting</li>
                <li>• Development tracking</li>
                <li>• Feedback collection</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Badge className="bg-indigo-100 text-indigo-800">Analytics & Reports</Badge>
              </CardTitle>
              <CardDescription>
                Generate comprehensive reports and analytics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Workforce analytics</li>
                <li>• Performance reports</li>
                <li>• Attendance tracking</li>
                <li>• Custom reports</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8">Quick Actions</h2>
        <Tabs defaultValue="employees" className="w-full max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="employees">Employees</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="shifts">Shifts</TabsTrigger>
            <TabsTrigger value="leaves">Leaves</TabsTrigger>
          </TabsList>
          <TabsContent value="employees" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Employee Management</CardTitle>
                <CardDescription>Manage your workforce efficiently</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Button onClick={() => toast({ title: "Add Employee", description: "Opening employee creation form" })}>
                    Add Employee
                  </Button>
                  <Button variant="outline" onClick={() => toast({ title: "View Directory", description: "Opening employee directory" })}>
                    View Directory
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="tasks" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Task Management</CardTitle>
                <CardDescription>Organize and track tasks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Button onClick={() => toast({ title: "Create Task", description: "Opening task creation form" })}>
                    Create Task
                  </Button>
                  <Button variant="outline" onClick={() => toast({ title: "View Tasks", description: "Opening task list" })}>
                    View Tasks
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="shifts" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Shift Management</CardTitle>
                <CardDescription>Manage work schedules</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Button onClick={() => toast({ title: "Schedule Shift", description: "Opening shift scheduling" })}>
                    Schedule Shift
                  </Button>
                  <Button variant="outline" onClick={() => toast({ title: "View Schedule", description: "Opening current schedule" })}>
                    View Schedule
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="leaves" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Leave Management</CardTitle>
                <CardDescription>Handle time off requests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Button onClick={() => toast({ title: "Request Leave", description: "Opening leave request form" })}>
                    Request Leave
                  </Button>
                  <Button variant="outline" onClick={() => toast({ title: "View Requests", description: "Opening leave requests" })}>
                    View Requests
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* System Status */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8">System Status</h2>
        <div className="max-w-4xl mx-auto">
          <Alert>
            <AlertDescription className="flex items-center justify-between">
              <span>✅ All systems operational</span>
              <Badge className="bg-green-100 text-green-800">Online</Badge>
            </AlertDescription>
          </Alert>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,234</div>
                <p className="text-xs text-muted-foreground">+12% from last week</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">567</div>
                <p className="text-xs text-muted-foreground">+8% from last week</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">23</div>
                <p className="text-xs text-muted-foreground">-5% from last week</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-8 border-t">
        <p className="text-gray-600">
          © 2024 Z.ai HRMS. All rights reserved. | 
          <span className="ml-2 text-blue-600">Powered by Z.ai Technology</span>
        </p>
      </footer>
    </div>
  )
}