"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BookingModal } from "@/components/booking-modal"
import { WaitlistModal } from "@/components/waitlist-modal"
import { Clock, Star, Users, BookOpen } from "lucide-react"

// Mock data for available tutors and time slots
const mockTutors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    subject: "Mathematics",
    rating: 4.9,
    experience: "5+ years",
    price: 45,
    avatar: "/diverse-classroom-teacher.png",
    availableSlots: [
      { time: "9:00 AM", available: true },
      { time: "10:30 AM", available: true },
      { time: "2:00 PM", available: false },
      { time: "3:30 PM", available: true },
    ],
  },
  {
    id: 2,
    name: "Prof. Michael Chen",
    subject: "Physics",
    rating: 4.8,
    experience: "8+ years",
    price: 50,
    avatar: "/diverse-professor-lecturing.png",
    availableSlots: [
      { time: "11:00 AM", available: true },
      { time: "1:00 PM", available: true },
      { time: "4:00 PM", available: false },
      { time: "5:30 PM", available: true },
    ],
  },
  {
    id: 3,
    name: "Ms. Emily Rodriguez",
    subject: "Chemistry",
    rating: 4.7,
    experience: "3+ years",
    price: 40,
    avatar: "/chemistry-teacher.jpg",
    availableSlots: [
      { time: "10:00 AM", available: true },
      { time: "12:00 PM", available: true },
      { time: "2:30 PM", available: true },
      { time: "4:30 PM", available: false },
    ],
  },
]

export default function BookPage() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [selectedTutor, setSelectedTutor] = useState(null)
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [showWaitlistModal, setShowWaitlistModal] = useState(false)

  const handleSlotSelect = (tutor, slot) => {
    setSelectedTutor(tutor)
    setSelectedSlot(slot)

    if (slot.available) {
      setShowBookingModal(true)
    } else {
      setShowWaitlistModal(true)
    }
  }

  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Book a Tutoring Session</h1>
          <p className="text-muted-foreground">Select a date and choose from our available expert tutors</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calendar Section */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-accent" />
                  Select Date
                </CardTitle>
                <CardDescription>Choose your preferred session date</CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                  className="rounded-md border"
                />
                <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium">Selected Date:</p>
                  <p className="text-sm text-muted-foreground">{formatDate(selectedDate)}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Available Tutors Section */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-2">Available Tutors</h2>
              <p className="text-muted-foreground">Choose from our qualified tutors for {formatDate(selectedDate)}</p>
            </div>

            <div className="space-y-6">
              {mockTutors.map((tutor) => (
                <Card key={tutor.id} className="border-2 hover:border-accent/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-16 h-16">
                          <AvatarImage src={tutor.avatar || "/placeholder.svg"} alt={tutor.name} />
                          <AvatarFallback>
                            {tutor.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{tutor.name}</CardTitle>
                          <CardDescription className="flex items-center gap-4 mt-1">
                            <span className="flex items-center gap-1">
                              <BookOpen className="w-4 h-4" />
                              {tutor.subject}
                            </span>
                            <span className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              {tutor.rating}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {tutor.experience}
                            </span>
                          </CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-accent">${tutor.price}</div>
                        <div className="text-sm text-muted-foreground">per hour</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <h4 className="font-medium">Available Time Slots</h4>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {tutor.availableSlots.map((slot, index) => (
                          <Button
                            key={index}
                            variant={slot.available ? "outline" : "secondary"}
                            size="sm"
                            className={`relative ${
                              slot.available
                                ? "hover:bg-accent hover:text-accent-foreground"
                                : "opacity-50 cursor-not-allowed"
                            }`}
                            onClick={() => handleSlotSelect(tutor, slot)}
                            disabled={!slot.available}
                          >
                            {slot.time}
                            {!slot.available && (
                              <Badge variant="destructive" className="absolute -top-2 -right-2 text-xs px-1">
                                Full
                              </Badge>
                            )}
                          </Button>
                        ))}
                      </div>
                      {tutor.availableSlots.every((slot) => !slot.available) && (
                        <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                          <p className="text-sm text-muted-foreground">
                            All slots are booked for this date. You can join the waitlist for any slot.
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        open={showBookingModal}
        onOpenChange={setShowBookingModal}
        tutor={selectedTutor}
        slot={selectedSlot}
        date={selectedDate}
      />

      {/* Waitlist Modal */}
      <WaitlistModal
        open={showWaitlistModal}
        onOpenChange={setShowWaitlistModal}
        tutor={selectedTutor}
        slot={selectedSlot}
        date={selectedDate}
      />
    </div>
  )
}
