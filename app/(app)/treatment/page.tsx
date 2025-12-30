"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { TreatmentTrackBadge } from "@/components/treatment-track-badge"
import { mockPatient } from "@/lib/mock-data"
import { Calendar, CheckCircle2, Circle, AlertTriangle, Pill, Stethoscope, TestTube, Syringe } from "lucide-react"

const chemoSchedule = [
  {
    id: 1,
    name: "Cycle 1",
    date: "2024-12-05",
    status: "completed",
    notes: "Completed successfully. Mild nausea managed.",
  },
  { id: 2, name: "Cycle 2", date: "2024-12-15", status: "upcoming", notes: "Blood test required Dec 12" },
  { id: 3, name: "Cycle 3", date: "2025-01-05", status: "scheduled", notes: "" },
  { id: 4, name: "Cycle 4", date: "2025-01-26", status: "scheduled", notes: "" },
]

const todaysTasks = [
  { id: 1, title: "Take anti-nausea medication", time: "8:00 AM", icon: Pill, completed: true },
  { id: 2, title: "Log morning vitals", time: "9:00 AM", icon: Stethoscope, completed: true },
  { id: 3, title: "Apply wound care", time: "10:00 AM", icon: Syringe, completed: false },
  { id: 4, title: "Hydration reminder", time: "2:00 PM", icon: TestTube, completed: false },
]

export default function TreatmentPage() {
  const completedCycles = chemoSchedule.filter((c) => c.status === "completed").length
  const totalCycles = chemoSchedule.length
  const progress = (completedCycles / totalCycles) * 100

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Treatment Track</h1>
          <p className="text-muted-foreground">Your personalized treatment dashboard</p>
        </div>
        <TreatmentTrackBadge track={mockPatient.treatmentTrack} />
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Treatment Progress</CardTitle>
          <CardDescription>
            {completedCycles} of {totalCycles} chemotherapy cycles completed
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Progress value={progress} className="flex-1 h-3" />
            <span className="text-lg font-bold text-foreground">{Math.round(progress)}%</span>
          </div>
          <p className="text-sm text-muted-foreground">Estimated completion: January 26, 2025</p>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Chemo Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Chemotherapy Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {chemoSchedule.map((cycle, index) => (
              <div key={cycle.id} className="flex gap-4">
                <div className="flex flex-col items-center">
                  {cycle.status === "completed" ? (
                    <CheckCircle2 className="h-6 w-6 text-success" />
                  ) : cycle.status === "upcoming" ? (
                    <AlertTriangle className="h-6 w-6 text-warning" />
                  ) : (
                    <Circle className="h-6 w-6 text-muted-foreground" />
                  )}
                  {index < chemoSchedule.length - 1 && (
                    <div className={`w-0.5 flex-1 my-2 ${cycle.status === "completed" ? "bg-success" : "bg-muted"}`} />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-foreground">{cycle.name}</h4>
                    <Badge
                      variant="outline"
                      className={
                        cycle.status === "completed"
                          ? "bg-success/10 text-success border-success/20"
                          : cycle.status === "upcoming"
                            ? "bg-warning/10 text-warning border-warning/20"
                            : ""
                      }
                    >
                      {cycle.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {new Date(cycle.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  {cycle.notes && <p className="text-sm text-muted-foreground mt-1">{cycle.notes}</p>}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Today's Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Today&apos;s Care Tasks</CardTitle>
            <CardDescription>
              {todaysTasks.filter((t) => t.completed).length} of {todaysTasks.length} completed
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {todaysTasks.map((task) => {
              const Icon = task.icon
              return (
                <div
                  key={task.id}
                  className={`flex items-center gap-4 rounded-lg border p-3 transition-colors ${
                    task.completed ? "bg-muted/50" : ""
                  }`}
                >
                  <Button variant={task.completed ? "default" : "outline"} size="icon" className="h-8 w-8 rounded-full">
                    {task.completed ? <CheckCircle2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                  </Button>
                  <div className="flex-1">
                    <p
                      className={`font-medium ${task.completed ? "text-muted-foreground line-through" : "text-foreground"}`}
                    >
                      {task.title}
                    </p>
                    <p className="text-sm text-muted-foreground">{task.time}</p>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>

      {/* Chemo Track Specific Alerts */}
      <Card className="border-warning bg-warning/5">
        <CardContent className="flex items-start gap-4 p-4">
          <AlertTriangle className="h-6 w-6 text-warning flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground">Chemo Track Reminders</h4>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              <li>• Avoid raw or undercooked foods to prevent infection</li>
              <li>• Stay away from crowded places during low immunity periods</li>
              <li>• Report any fever above 38°C immediately</li>
              <li>• Drink at least 2-3 liters of water daily</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
