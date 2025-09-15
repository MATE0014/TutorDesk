"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, TrendingDown, Users, Calendar, Clock } from "lucide-react"

// Mock data for charts
const monthlyBookingsData = [
  { month: "Jan", bookings: 12, earnings: 540 },
  { month: "Feb", bookings: 19, earnings: 855 },
  { month: "Mar", bookings: 15, earnings: 675 },
  { month: "Apr", bookings: 22, earnings: 990 },
  { month: "May", bookings: 28, earnings: 1260 },
  { month: "Jun", bookings: 24, earnings: 1080 },
]

const weeklySessionsData = [
  { day: "Mon", sessions: 4 },
  { day: "Tue", sessions: 6 },
  { day: "Wed", sessions: 3 },
  { day: "Thu", sessions: 8 },
  { day: "Fri", sessions: 5 },
  { day: "Sat", sessions: 2 },
  { day: "Sun", sessions: 1 },
]

const subjectDistributionData = [
  { subject: "Mathematics", sessions: 45, color: "hsl(var(--chart-1))" },
  { subject: "Physics", sessions: 28, color: "hsl(var(--chart-2))" },
  { subject: "Chemistry", sessions: 22, color: "hsl(var(--chart-3))" },
  { subject: "Biology", sessions: 15, color: "hsl(var(--chart-4))" },
  { subject: "Other", sessions: 8, color: "hsl(var(--chart-5))" },
]

const performanceMetrics = [
  {
    title: "Student Satisfaction",
    value: "4.8/5.0",
    change: "+0.2",
    trend: "up",
    icon: Users,
  },
  {
    title: "Session Completion Rate",
    value: "96%",
    change: "+2%",
    trend: "up",
    icon: Calendar,
  },
  {
    title: "Average Session Duration",
    value: "58 min",
    change: "-3 min",
    trend: "down",
    icon: Clock,
  },
  {
    title: "Monthly Growth",
    value: "18%",
    change: "+5%",
    trend: "up",
    icon: TrendingUp,
  },
]

export function AnalyticsCharts() {
  return (
    <div className="space-y-6">
      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <metric.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center text-xs">
                {metric.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                )}
                <span className={metric.trend === "up" ? "text-green-500" : "text-red-500"}>{metric.change}</span>
                <span className="text-muted-foreground ml-1">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Monthly Bookings & Earnings */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Bookings & Earnings</CardTitle>
            <CardDescription>Track your booking volume and earnings over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyBookingsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="bookings" fill="hsl(var(--chart-1))" name="Bookings" />
                <Bar yAxisId="right" dataKey="earnings" fill="hsl(var(--chart-2))" name="Earnings ($)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Weekly Sessions */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Session Distribution</CardTitle>
            <CardDescription>Your session patterns throughout the week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklySessionsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="sessions"
                  stroke="hsl(var(--chart-3))"
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--chart-3))", strokeWidth: 2, r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Subject Distribution */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Subject Distribution</CardTitle>
            <CardDescription>Breakdown of sessions by subject area</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={subjectDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ subject, percent }) => `${subject} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="sessions"
                  >
                    {subjectDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Top Subjects */}
        <Card>
          <CardHeader>
            <CardTitle>Top Subjects</CardTitle>
            <CardDescription>Most popular subjects this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subjectDistributionData
                .sort((a, b) => b.sessions - a.sessions)
                .slice(0, 5)
                .map((subject, index) => (
                  <div key={subject.subject} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: subject.color }}></div>
                      <span className="text-sm font-medium">{subject.subject}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{subject.sessions}</Badge>
                      {index === 0 && <Badge className="bg-accent">Most Popular</Badge>}
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your latest tutoring activities and milestones</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Completed session with Emily Chen</p>
                <p className="text-xs text-muted-foreground">Mathematics - Calculus • 2 hours ago</p>
              </div>
              <Badge variant="outline" className="text-green-600 border-green-600">
                Completed
              </Badge>
            </div>

            <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">New booking request from Michael Rodriguez</p>
                <p className="text-xs text-muted-foreground">Mathematics - Algebra • 4 hours ago</p>
              </div>
              <Badge variant="outline" className="text-blue-600 border-blue-600">
                Pending
              </Badge>
            </div>

            <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Reached 100 completed sessions milestone!</p>
                <p className="text-xs text-muted-foreground">Achievement unlocked • 1 day ago</p>
              </div>
              <Badge className="bg-accent">Milestone</Badge>
            </div>

            <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Student joined waitlist for Physics session</p>
                <p className="text-xs text-muted-foreground">Sarah Kim • 2 days ago</p>
              </div>
              <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                Waitlist
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
