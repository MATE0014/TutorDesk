"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, Users, CheckCircle } from "lucide-react"

export function WaitlistModal({ open, onOpenChange, tutor, slot, date }) {
  const [step, setStep] = useState("form") // "form" or "success"
  const [formData, setFormData] = useState({
    studentName: "",
    email: "",
    phone: "",
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setStep("success")
  }

  const handleClose = () => {
    setStep("form")
    setFormData({ studentName: "", email: "", phone: "" })
    onOpenChange(false)
  }

  const formatDate = (date) => {
    return date?.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  if (!tutor || !slot) return null

  if (step === "success") {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <div className="flex items-center justify-center mb-4">
              <CheckCircle className="w-16 h-16 text-green-500" />
            </div>
            <DialogTitle className="text-center text-2xl">You're on the Waitlist!</DialogTitle>
            <DialogDescription className="text-center">
              We'll notify you immediately if this slot becomes available
            </DialogDescription>
          </DialogHeader>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">What happens next?</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• You'll get an email confirmation</li>
              <li>• We'll notify you if the slot opens up</li>
              <li>• You'll have 15 minutes to book when notified</li>
            </ul>
          </div>

          <DialogFooter>
            <Button onClick={handleClose} className="w-full bg-accent hover:bg-accent/90">
              Got it!
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-accent" />
            Join Waitlist
          </DialogTitle>
          <DialogDescription>
            This time slot is currently full. Join the waitlist to be notified if it becomes available.
          </DialogDescription>
        </DialogHeader>

        {/* Session Summary */}
        <div className="bg-muted/50 rounded-lg p-4 space-y-3">
          <div className="flex items-center gap-3">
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
              <h3 className="font-semibold">{tutor.name}</h3>
              <p className="text-sm text-muted-foreground">{tutor.subject}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-accent" />
              <span>{formatDate(date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent" />
              <span>{slot.time}</span>
            </div>
          </div>
        </div>

        {/* Waitlist Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="waitlistName">Full Name *</Label>
            <Input
              id="waitlistName"
              value={formData.studentName}
              onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="waitlistEmail">Email *</Label>
            <Input
              id="waitlistEmail"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="waitlistPhone">Phone Number (optional)</Label>
            <Input
              id="waitlistPhone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> You'll be notified via email and SMS (if provided) when this slot becomes
              available. You'll have 15 minutes to confirm your booking.
            </p>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-accent hover:bg-accent/90">
              Join Waitlist
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
