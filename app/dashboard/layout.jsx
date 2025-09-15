"use client"

import { Navbar } from "@/components/navbar"
import { DashboardSidebar } from "@/components/dashboard-sidebar"

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="flex">
        {/* Sidebar */}
        <DashboardSidebar />

        {/* Main Content */}
        <div className="flex-1 p-4 lg:p-6 ml-0 lg:ml-0">
          <div className="mb-6 lg:mb-8 mt-12 lg:mt-0">{children}</div>
        </div>
      </div>
    </div>
  )
}
