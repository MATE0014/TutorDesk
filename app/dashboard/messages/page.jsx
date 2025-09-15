import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Send } from "lucide-react"

export default function MessagesPage() {
  const conversations = [
    {
      id: 1,
      student: "Alex Chen",
      lastMessage: "Thank you for the great session today! I finally understand calculus derivatives.",
      time: "2 hours ago",
      unread: 0,
      subject: "Mathematics",
    },
    {
      id: 2,
      student: "Maria Garcia",
      lastMessage: "Could we reschedule tomorrow's physics session to 5 PM instead?",
      time: "5 hours ago",
      unread: 2,
      subject: "Physics",
    },
    {
      id: 3,
      student: "James Wilson",
      lastMessage: "I'm having trouble with the chemistry homework you assigned.",
      time: "1 day ago",
      unread: 1,
      subject: "Chemistry",
    },
    {
      id: 4,
      student: "Sarah Kim",
      lastMessage: "The practice problems really helped! Ready for the test.",
      time: "2 days ago",
      unread: 0,
      subject: "Mathematics",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Messages</h1>
          <p className="text-muted-foreground">Communicate with your students</p>
        </div>
        <Button>
          <Send className="w-4 h-4 mr-2" />
          New Message
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Messages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">247</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Unread</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">95%</div>
            <p className="text-xs text-muted-foreground">Within 2 hours</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Recent Conversations
          </CardTitle>
          <CardDescription>Your latest messages with students</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer"
              >
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {conversation.student
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold truncate">{conversation.student}</h4>
                    <div className="flex items-center gap-2">
                      {conversation.unread > 0 && (
                        <Badge variant="destructive" className="text-xs">
                          {conversation.unread}
                        </Badge>
                      )}
                      <span className="text-xs text-muted-foreground">{conversation.time}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{conversation.subject}</p>
                  <p className="text-sm truncate">{conversation.lastMessage}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
