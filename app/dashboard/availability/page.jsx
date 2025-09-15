import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Calendar, Plus, Edit } from "lucide-react"

export default function AvailabilityPage() {
  const timeSlots = [
    { day: "Monday", slots: ["9:00 AM - 12:00 PM", "2:00 PM - 5:00 PM"], available: true },
    { day: "Tuesday", slots: ["10:00 AM - 1:00 PM", "3:00 PM - 6:00 PM"], available: true },
    { day: "Wednesday", slots: ["9:00 AM - 12:00 PM", "1:00 PM - 4:00 PM"], available: true },
    { day: "Thursday", slots: ["11:00 AM - 2:00 PM", "4:00 PM - 7:00 PM"], available: true },
    { day: "Friday", slots: ["9:00 AM - 12:00 PM", "2:00 PM - 3:00 PM"], available: true },
    { day: "Saturday", slots: ["10:00 AM - 2:00 PM"], available: false },
    { day: "Sunday", slots: [], available: false },
  ]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Availability</h1>
          <p className="text-muted-foreground">Manage your teaching schedule and time slots</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Time Slot
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Weekly Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">32</div>
            <p className="text-xs text-muted-foreground">Available for booking</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Booked Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18</div>
            <p className="text-xs text-muted-foreground">56% utilization</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Open Slots</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">14</div>
            <p className="text-xs text-muted-foreground">Ready for booking</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Weekly Schedule
          </CardTitle>
          <CardDescription>Your availability for each day of the week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {timeSlots.map((day) => (
              <div key={day.day} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-20 font-medium">{day.day}</div>
                  <div className="flex items-center gap-2">
                    <Badge variant={day.available ? "default" : "secondary"}>
                      {day.available ? "Available" : "Unavailable"}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-sm text-muted-foreground">
                    {day.slots.length > 0 ? (
                      <div className="space-y-1">
                        {day.slots.map((slot, index) => (
                          <div key={index} className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {slot}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span>No time slots</span>
                    )}
                  </div>
                  <Button variant="outline" size="sm">
                    <Edit className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
