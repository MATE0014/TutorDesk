import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Users, Mail, Phone, BookOpen } from "lucide-react"

export default function StudentsPage() {
  const students = [
    {
      id: 1,
      name: "Alex Chen",
      email: "alex.chen@email.com",
      phone: "+1 (555) 123-4567",
      subject: "Mathematics",
      level: "High School",
      sessions: 12,
      status: "Active",
    },
    {
      id: 2,
      name: "Maria Garcia",
      email: "maria.garcia@email.com",
      phone: "+1 (555) 234-5678",
      subject: "Physics",
      level: "College",
      sessions: 8,
      status: "Active",
    },
    {
      id: 3,
      name: "James Wilson",
      email: "james.wilson@email.com",
      phone: "+1 (555) 345-6789",
      subject: "Chemistry",
      level: "High School",
      sessions: 5,
      status: "Inactive",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Students</h1>
          <p className="text-muted-foreground">Manage your student roster and track progress</p>
        </div>
        <Button>
          <Users className="w-4 h-4 mr-2" />
          Add Student
        </Button>
      </div>

      <div className="grid gap-6">
        {students.map((student) => (
          <Card key={student.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {student.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-lg">{student.name}</h3>
                    <p className="text-muted-foreground">
                      {student.subject} • {student.level}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {student.email}
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {student.phone}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-right space-y-2">
                  <Badge variant={student.status === "Active" ? "default" : "secondary"}>{student.status}</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <BookOpen className="w-3 h-3" />
                    {student.sessions} sessions
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View Profile
                    </Button>
                    <Button variant="outline" size="sm">
                      Message
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
