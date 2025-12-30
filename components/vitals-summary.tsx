"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Thermometer, Heart, Activity, Wind } from "lucide-react"
import { mockVitals } from "@/lib/mock-data"

export function VitalsSummary() {
  const latestVital = mockVitals[0]
  const hasAlert = latestVital.alert !== "normal"

  const vitals = [
    {
      label: "Temperature",
      value: `${latestVital.temperature}°C`,
      icon: Thermometer,
      status: latestVital.temperature >= 38 ? "warning" : "normal",
    },
    {
      label: "Blood Pressure",
      value: `${latestVital.bloodPressure.systolic}/${latestVital.bloodPressure.diastolic}`,
      icon: Activity,
      status: "normal",
    },
    {
      label: "Heart Rate",
      value: `${latestVital.heartRate} bpm`,
      icon: Heart,
      status: "normal",
    },
    {
      label: "O₂ Saturation",
      value: `${latestVital.oxygenSaturation}%`,
      icon: Wind,
      status: latestVital.oxygenSaturation < 95 ? "warning" : "normal",
    },
  ]

  return (
    <Card className={hasAlert ? "border-warning" : ""}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Today&apos;s Vitals</CardTitle>
        {hasAlert ? (
          <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
            Needs Attention
          </Badge>
        ) : (
          <Badge variant="outline" className="bg-success/10 text-success border-success/20">
            All Normal
          </Badge>
        )}
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {vitals.map((vital) => {
            const Icon = vital.icon
            return (
              <div key={vital.label} className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    vital.status === "warning" ? "bg-warning/10 text-warning" : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{vital.label}</p>
                  <p className={`font-semibold ${vital.status === "warning" ? "text-warning" : "text-foreground"}`}>
                    {vital.value}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
