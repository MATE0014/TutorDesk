"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CheckCircle, Calendar, Clock, User, Mail, Phone, FileText } from "lucide-react"

export function BookingConfirmation({ open, onOpenChange, tutor, slot, date, bookingId, studentInfo }) {
  const formatDate = (date) => {
    return date?.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <CheckCircle className="w-16 h-16 text-green-500" />
          </div>
          <DialogTitle className="text-center text-2xl">Booking Confirmed!</DialogTitle>
          <DialogDescription className="text-center">
            Your tutoring session has been successfully booked
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Booking ID */}
          <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 text-center">
            <p className="text-sm text-muted-foreground mb-1">Booking ID</p>
            <p className="text-2xl font-bold text-accent">{bookingId}</p>
          </div>

          {/* Session Details */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Session Details</h3>

            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Avatar>
                <AvatarImage src={tutor.avatar || "/placeholder.svg"} alt={tutor.name} />
                <AvatarFallback>
                  {tutor.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h4 className="font-medium">{tutor.name}</h4>
                <p className="text-sm text-muted-foreground">{tutor.subject}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent" />
                <div>
                  <p className="text-sm font-medium">Date</p>
                  <p className="text-sm text-muted-foreground">{formatDate(date)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent" />
                <div>
                  <p className="text-sm font-medium">Time</p>
                  <p className="text-sm text-muted-foreground">{slot.time}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Student Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Your Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-accent" />
                <span className="text-sm">{studentInfo.studentName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent" />
                <span className="text-sm">{studentInfo.email}</span>
              </div>
              {studentInfo.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-accent" />
                  <span className="text-sm">{studentInfo.phone}</span>
                </div>
              )}
              {studentInfo.notes && (
                <div className="flex items-start gap-2">
                  <FileText className="w-4 h-4 text-accent mt-0.5" />
                  <span className="text-sm">{studentInfo.notes}</span>
                </div>
              )}
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">What's Next?</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• You'll receive a confirmation email shortly</li>
              <li>• Your tutor will contact you before the session</li>
              <li>• Join the session using the link in your email</li>
            </ul>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={onOpenChange} className="w-full bg-accent hover:bg-accent/90">
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
