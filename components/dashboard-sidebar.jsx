"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  LayoutDashboard,
  Calendar,
  Users,
  BarChart3,
  Settings,
  BookOpen,
  Clock,
  MessageSquare,
  Menu,
  X,
} from "lucide-react"

const sidebarItems = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Schedule",
    href: "/dashboard/schedule",
    icon: Calendar,
  },
  {
    title: "Students",
    href: "/dashboard/students",
    icon: Users,
  },
  {
    title: "Sessions",
    href: "/dashboard/sessions",
    icon: BookOpen,
  },
  {
    title: "Availability",
    href: "/dashboard/availability",
    icon: Clock,
  },
  {
    title: "Messages",
    href: "/dashboard/messages",
    icon: MessageSquare,
  },
  {
    title: "Analytics",
    href: "/dashboard/analytics",
    icon: BarChart3,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const SidebarContent = () => (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6 lg:mb-8">
        <div className="flex items-center gap-3">
          <Avatar className="w-12 h-12">
            <AvatarImage src="/professional-teacher.png" alt="Teacher" />
            <AvatarFallback className="bg-primary text-primary-foreground">SJ</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold text-sidebar-foreground">Dr. Sarah Johnson</h3>
            <p className="text-sm text-sidebar-foreground/70">Mathematics Tutor</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setIsMobileMenuOpen(false)}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Button
              key={item.href}
              variant={isActive ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                isActive && "bg-sidebar-accent text-sidebar-accent-foreground",
              )}
              asChild
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Link href={item.href}>
                <item.icon className="w-4 h-4" />
                {item.title}
              </Link>
            </Button>
          )
        })}
      </nav>
    </div>
  )

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        className="lg:hidden fixed top-4 left-4 z-50 bg-background border border-border"
        onClick={() => setIsMobileMenuOpen(true)}
      >
        <Menu className="w-4 h-4" />
      </Button>

      <div className="hidden lg:block w-64 bg-sidebar border-r border-sidebar-border h-screen sticky top-0">
        <SidebarContent />
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="fixed left-0 top-0 h-full w-64 bg-sidebar border-r border-sidebar-border">
            <SidebarContent />
          </div>
        </div>
      )}
    </>
  )
}
