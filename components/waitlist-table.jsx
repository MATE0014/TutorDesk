"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { UserPlus, X, Calendar, Clock, Mail } from "lucide-react"

// Mock waitlist data
const mockWaitlist = [
  {
    id: "WL-001",
    studentName: "Alex Johnson",
    studentEmail: "alex.j@email.com",
    phone: "+1 (555) 123-4567",
    requestedDate: "2024-01-15",
    requestedTime: "2:00 PM",
    joinedDate: "2024-01-10",
    priority: "high",
  },
  {
    id: "WL-002",
    studentName: "Maria Garcia",
    studentEmail: "maria.g@email.com",
    phone: "+1 (555) 234-5678",
    requestedDate: "2024-01-16",
    requestedTime: "10:30 AM",
    joinedDate: "2024-01-11",
    priority: "medium",
  },
  {
    id: "WL-003",
    studentName: "James Wilson",
    studentEmail: "james.w@email.com",
    phone: "",
    requestedDate: "2024-01-17",
    requestedTime: "3:30 PM",
    joinedDate: "2024-01-12",
    priority: "low",
  },
  {
    id: "WL-004",
    studentName: "Sophie Brown",
    studentEmail: "sophie.b@email.com",
    phone: "+1 (555) 345-6789",
    requestedDate: "2024-01-18",
    requestedTime: "11:00 AM",
    joinedDate: "2024-01-13",
    priority: "high",
  },
  {
    id: "WL-005",
    studentName: "Ryan Lee",
    studentEmail: "ryan.l@email.com",
    phone: "+1 (555) 456-7890",
    requestedDate: "2024-01-19",
    requestedTime: "1:00 PM",
    joinedDate: "2024-01-14",
    priority: "medium",
  },
]

export function WaitlistTable() {
  const [waitlist, setWaitlist] = useState(mockWaitlist)

  const handleInvite = (waitlistId) => {
    // Remove from waitlist when invited
    setWaitlist(waitlist.filter((item) => item.id !== waitlistId))
  }

  const handleRemove = (waitlistId) => {
    setWaitlist(waitlist.filter((item) => item.id !== waitlistId))
  }

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">High</Badge>
      case "medium":
        return (
          <Badge variant="outline" className="text-yellow-600 border-yellow-600">
            Medium
          </Badge>
        )
      case "low":
        return <Badge variant="secondary">Low</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Student</TableHead>
            <TableHead>Requested Session</TableHead>
            <TableHead>Joined Waitlist</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {waitlist.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="/diverse-students-studying.png" alt={item.studentName} />
                    <AvatarFallback>
                      {item.studentName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{item.studentName}</div>
                    <div className="text-sm text-muted-foreground flex items-center gap-2">
                      <Mail className="w-3 h-3" />
                      {item.studentEmail}
                    </div>
                    {item.phone && <div className="text-sm text-muted-foreground">{item.phone}</div>}
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-accent" />
                    {formatDate(item.requestedDate)}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-accent" />
                    {item.requestedTime}
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="text-sm text-muted-foreground">{formatDate(item.joinedDate)}</div>
              </TableCell>
              <TableCell>{getPriorityBadge(item.priority)}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-green-600 border-green-600 hover:bg-green-50 bg-transparent"
                    onClick={() => handleInvite(item.id)}
                  >
                    <UserPlus className="w-4 h-4 mr-1" />
                    Invite
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-red-600 border-red-600 hover:bg-red-50 bg-transparent"
                    onClick={() => handleRemove(item.id)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {waitlist.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <p>No students on the waitlist</p>
        </div>
      )}
    </div>
  )
}
