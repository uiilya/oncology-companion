import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { PhaseIndicator } from "@/components/phase-indicator"
import { TreatmentTrackBadge } from "@/components/treatment-track-badge"
import { QuickActions } from "@/components/quick-actions"
import { UpcomingAppointments } from "@/components/upcoming-appointments"
import { VitalsSummary } from "@/components/vitals-summary"
import { mockPatient } from "@/lib/mock-data"
import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangle, Calendar, DollarSign, FileCheck } from "lucide-react"

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <DashboardHeader patientName={mockPatient.name} hospital={mockPatient.hospital} />
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          <div className="mx-auto max-w-6xl space-y-6">
            {/* Phase Indicator */}
            <PhaseIndicator currentPhase={mockPatient.currentPhase} />

            {/* Patient Summary */}
            <div className="flex flex-wrap items-center gap-3">
              <TreatmentTrackBadge track={mockPatient.treatmentTrack} />
              <span className="text-sm text-muted-foreground">
                {mockPatient.diagnosis} • {mockPatient.stage}
              </span>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-1/10">
                    <Calendar className="h-6 w-6 text-chart-1" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Days in Treatment</p>
                    <p className="text-2xl font-bold text-foreground">12</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-2/10">
                    <FileCheck className="h-6 w-6 text-chart-2" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Chemo Cycles</p>
                    <p className="text-2xl font-bold text-foreground">1/4</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-3/10">
                    <DollarSign className="h-6 w-6 text-chart-3" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Spent</p>
                    <p className="text-2xl font-bold text-foreground">$10,345</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
                    <AlertTriangle className="h-6 w-6 text-warning" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Visa Expires</p>
                    <p className="text-2xl font-bold text-foreground">18 days</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Grid */}
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-6">
                <UpcomingAppointments />
                <VitalsSummary />
              </div>
              <div>
                <QuickActions />
              </div>
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
