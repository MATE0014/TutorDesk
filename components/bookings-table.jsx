"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Check, X, Eye, Calendar, Clock } from "lucide-react"

// Mock booking data
const mockBookings = [
  {
    id: "TDS-123456",
    studentName: "Emily Chen",
    studentEmail: "emily.chen@email.com",
    subject: "Mathematics",
    date: "2024-01-15",
    time: "2:00 PM",
    status: "pending",
    notes: "Need help with calculus derivatives",
    bookingDate: "2024-01-10",
  },
  {
    id: "TDS-123457",
    studentName: "Michael Rodriguez",
    studentEmail: "michael.r@email.com",
    subject: "Mathematics",
    date: "2024-01-16",
    time: "10:30 AM",
    status: "pending",
    notes: "Struggling with algebra word problems",
    bookingDate: "2024-01-11",
  },
  {
    id: "TDS-123458",
    studentName: "Sarah Kim",
    studentEmail: "sarah.kim@email.com",
    subject: "Mathematics",
    date: "2024-01-17",
    time: "3:30 PM",
    status: "approved",
    notes: "Geometry proofs review",
    bookingDate: "2024-01-12",
  },
  {
    id: "TDS-123459",
    studentName: "David Thompson",
    studentEmail: "david.t@email.com",
    subject: "Mathematics",
    date: "2024-01-18",
    time: "11:00 AM",
    status: "declined",
    notes: "Statistics and probability",
    bookingDate: "2024-01-13",
  },
  {
    id: "TDS-123460",
    studentName: "Lisa Wang",
    studentEmail: "lisa.wang@email.com",
    subject: "Mathematics",
    date: "2024-01-19",
    time: "1:00 PM",
    status: "pending",
    notes: "Trigonometry functions",
    bookingDate: "2024-01-14",
  },
]

export function BookingsTable() {
  const [bookings, setBookings] = useState(mockBookings)

  const handleApprove = (bookingId) => {
    setBookings(bookings.map((booking) => (booking.id === bookingId ? { ...booking, status: "approved" } : booking)))
  }

  const handleDecline = (bookingId) => {
    setBookings(bookings.map((booking) => (booking.id === bookingId ? { ...booking, status: "declined" } : booking)))
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return (
          <Badge variant="outline" className="text-yellow-600 border-yellow-600">
            Pending
          </Badge>
        )
      case "approved":
        return (
          <Badge variant="outline" className="text-green-600 border-green-600">
            Approved
          </Badge>
        )
      case "declined":
        return (
          <Badge variant="outline" className="text-red-600 border-red-600">
            Declined
          </Badge>
        )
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
            <TableHead>Session Details</TableHead>
            <TableHead>Booking Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Notes</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map((booking) => (
            <TableRow key={booking.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="/diverse-students-studying.png" alt={booking.studentName} />
                    <AvatarFallback>
                      {booking.studentName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{booking.studentName}</div>
                    <div className="text-sm text-muted-foreground">{booking.studentEmail}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-accent" />
                    {formatDate(booking.date)}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-accent" />
                    {booking.time}
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="text-sm text-muted-foreground">{formatDate(booking.bookingDate)}</div>
              </TableCell>
              <TableCell>{getStatusBadge(booking.status)}</TableCell>
              <TableCell>
                <div className="max-w-xs truncate text-sm text-muted-foreground">{booking.notes}</div>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                  {booking.status === "pending" && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-green-600 border-green-600 hover:bg-green-50 bg-transparent"
                        onClick={() => handleApprove(booking.id)}
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 border-red-600 hover:bg-red-50 bg-transparent"
                        onClick={() => handleDecline(booking.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
