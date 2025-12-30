"use client"

import { SidebarTrigger } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bell, Phone } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface DashboardHeaderProps {
  patientName: string
  hospital?: string
}

export function DashboardHeader({ patientName, hospital }: DashboardHeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="-ml-2" />
        <div className="hidden sm:block">
          <h2 className="text-sm font-medium text-foreground">Welcome back,</h2>
          <p className="text-lg font-semibold text-foreground">{patientName}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {hospital && (
          <Badge variant="secondary" className="hidden md:flex">
            {hospital}
          </Badge>
        )}

        <Button variant="outline" size="icon" className="relative bg-transparent">
          <Bell className="h-4 w-4" />
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] text-destructive-foreground">
            2
          </span>
        </Button>

        <Button variant="destructive" size="sm" className="gap-2">
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">Emergency</span>
        </Button>

        <Avatar className="h-9 w-9">
          <AvatarFallback className="bg-primary text-primary-foreground text-sm">
            {patientName
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
