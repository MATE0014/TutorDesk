import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Plus } from "lucide-react"

export default function SchedulePage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Schedule</h1>
          <p className="text-muted-foreground">Manage your teaching schedule and appointments</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Time Slot
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Today's Sessions
            </CardTitle>
            <CardDescription>Your scheduled sessions for today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="font-medium">Math Tutoring</p>
                  <p className="text-sm text-muted-foreground">with Alex Chen</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">2:00 PM</p>
                  <p className="text-sm text-muted-foreground">1 hour</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="font-medium">Physics Help</p>
                  <p className="text-sm text-muted-foreground">with Maria Garcia</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">4:00 PM</p>
                  <p className="text-sm text-muted-foreground">1.5 hours</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Available Hours
            </CardTitle>
            <CardDescription>Your weekly availability</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Monday</span>
                <span className="text-muted-foreground">9:00 AM - 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Tuesday</span>
                <span className="text-muted-foreground">10:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Wednesday</span>
                <span className="text-muted-foreground">9:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Thursday</span>
                <span className="text-muted-foreground">11:00 AM - 7:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Friday</span>
                <span className="text-muted-foreground">9:00 AM - 3:00 PM</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Manage your schedule efficiently</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start bg-transparent">
              <Calendar className="w-4 h-4 mr-2" />
              View Calendar
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent">
              <Clock className="w-4 h-4 mr-2" />
              Set Availability
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent">
              <Plus className="w-4 h-4 mr-2" />
              Block Time
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
