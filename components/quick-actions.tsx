"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Upload, Calendar, MapPin, Thermometer } from "lucide-react"

const actions = [
  {
    title: "Upload Document",
    description: "Add medical records",
    icon: Upload,
    href: "/dossier",
    variant: "default" as const,
  },
  {
    title: "Log Vitals",
    description: "Record daily readings",
    icon: Thermometer,
    href: "/vitals",
    variant: "outline" as const,
  },
  {
    title: "Find Food",
    description: "Safe dining options",
    icon: MapPin,
    href: "/food",
    variant: "outline" as const,
  },
  {
    title: "View Schedule",
    description: "Appointments & cycles",
    icon: Calendar,
    href: "/treatment",
    variant: "outline" as const,
  },
]

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon
          return (
            <Button key={action.title} variant={action.variant} className="h-auto flex-col gap-2 py-4" asChild>
              <Link href={action.href}>
                <Icon className="h-5 w-5" />
                <div className="text-center">
                  <div className="text-sm font-medium">{action.title}</div>
                  <div className="text-xs opacity-70">{action.description}</div>
                </div>
              </Link>
            </Button>
          )
        })}
      </CardContent>
    </Card>
  )
}
