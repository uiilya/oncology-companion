import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin } from "lucide-react"

const appointments = [
  {
    id: "1",
    title: "Chemotherapy Cycle 2",
    date: "2024-12-15",
    time: "10:00 AM",
    location: "Sunway Medical Centre",
    type: "treatment",
  },
  {
    id: "2",
    title: "Blood Test (Pre-Chemo)",
    date: "2024-12-12",
    time: "8:00 AM",
    location: "SMC Lab",
    type: "lab",
  },
  {
    id: "3",
    title: "Dr. Ahmad Follow-up",
    date: "2024-12-18",
    time: "2:30 PM",
    location: "Oncology Clinic",
    type: "consultation",
  },
]

const typeStyles = {
  treatment: "bg-chart-1/10 text-chart-1 border-chart-1/20",
  lab: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  consultation: "bg-chart-4/10 text-chart-4 border-chart-4/20",
}

export function UpcomingAppointments() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Upcoming Appointments</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {appointments.map((apt) => (
          <div key={apt.id} className="flex gap-4 rounded-lg border p-3">
            <div className="flex h-12 w-12 flex-shrink-0 flex-col items-center justify-center rounded-lg bg-muted">
              <span className="text-xs text-muted-foreground">
                {new Date(apt.date).toLocaleDateString("en-US", { month: "short" })}
              </span>
              <span className="text-lg font-bold text-foreground">{new Date(apt.date).getDate()}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-medium text-foreground truncate">{apt.title}</h4>
                <Badge variant="outline" className={typeStyles[apt.type as keyof typeof typeStyles]}>
                  {apt.type}
                </Badge>
              </div>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {apt.time}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {apt.location}
                </span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
