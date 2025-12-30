"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import { checkVitals, type VitalsSeverity } from "@/lib/vitals-checker"
import {
  Thermometer,
  Heart,
  Activity,
  Wind,
  AlertTriangle,
  Plus,
  Phone,
  CheckCircle2,
  AlertCircle,
  Clock,
  Loader2,
} from "lucide-react"

interface VitalsRecord {
  id: string
  temperature: number
  systolic: number
  diastolic: number
  heart_rate: number
  oxygen_saturation: number
  status_color: VitalsSeverity
  messages: string[]
  created_at: string
}

export default function VitalsPage() {
  const [showForm, setShowForm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const [temperature, setTemperature] = useState("")
  const [systolic, setSystolic] = useState("")
  const [diastolic, setDiastolic] = useState("")
  const [heartRate, setHeartRate] = useState("")
  const [oxygenSaturation, setOxygenSaturation] = useState("")

  const [recentReadings, setRecentReadings] = useState<VitalsRecord[]>([])
  const [currentResult, setCurrentResult] = useState<{
    result: ReturnType<typeof checkVitals>
    vitals: { temp: number; hr: number; sys: number; dia: number; o2: number }
  } | null>(null)

  const supabase = createClient()

  useEffect(() => {
    fetchRecentReadings()
  }, [])

  const fetchRecentReadings = async () => {
    setIsLoading(true)
    const { data, error } = await supabase
      .from("vitals_readings")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20)

    if (error) {
      console.log("[v0] Error fetching readings:", error.message)
    } else {
      setRecentReadings(data || [])
    }
    setIsLoading(false)
  }

  const handleCheckVitals = async () => {
    const temp = Number.parseFloat(temperature)
    const hr = Number.parseInt(heartRate)
    const sys = Number.parseInt(systolic)
    const dia = Number.parseInt(diastolic)
    const o2 = Number.parseInt(oxygenSaturation)

    if (isNaN(temp) || isNaN(hr) || isNaN(sys) || isNaN(dia) || isNaN(o2)) {
      return
    }

    setIsSubmitting(true)

    const result = checkVitals(temp, hr, sys, dia, o2)

    // Set current result for immediate display
    setCurrentResult({ result, vitals: { temp, hr, sys, dia, o2 } })

    const { error } = await supabase.from("vitals_readings").insert({
      temperature: temp,
      systolic: sys,
      diastolic: dia,
      heart_rate: hr,
      oxygen_saturation: o2,
      status_color: result.color,
      messages: result.messages,
    })

    if (error) {
      console.log("[v0] Error saving vitals:", error.message)
    } else {
      // Refresh the readings list
      await fetchRecentReadings()
    }

    setIsSubmitting(false)
  }

  const resetForm = () => {
    setTemperature("")
    setSystolic("")
    setDiastolic("")
    setHeartRate("")
    setOxygenSaturation("")
    setCurrentResult(null)
    setShowForm(false)
  }

  const getStatusStyles = (color: VitalsSeverity) => {
    switch (color) {
      case "RED":
        return {
          bg: "bg-destructive",
          border: "border-destructive",
          text: "text-destructive",
          lightBg: "bg-destructive/10",
          icon: AlertTriangle,
        }
      case "YELLOW":
        return {
          bg: "bg-amber-500",
          border: "border-amber-500",
          text: "text-amber-600",
          lightBg: "bg-amber-50",
          icon: AlertCircle,
        }
      case "GREEN":
        return {
          bg: "bg-emerald-500",
          border: "border-emerald-500",
          text: "text-emerald-600",
          lightBg: "bg-emerald-50",
          icon: CheckCircle2,
        }
    }
  }

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
  }

  const getStatusLabel = (color: VitalsSeverity) => {
    switch (color) {
      case "GREEN":
        return "Healthy"
      case "YELLOW":
        return "Warning"
      case "RED":
        return "Alert"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Sepsis & Vitals Monitor</h1>
          <p className="text-muted-foreground">Track daily vitals and receive clinical decision support alerts</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2">
          <Plus className="h-4 w-4" />
          Log Today&apos;s Vitals
        </Button>
      </div>

      {/* Current Result Alert */}
      {currentResult && (
        <Card
          className={`${getStatusStyles(currentResult.result.color).border} ${getStatusStyles(currentResult.result.color).lightBg}`}
        >
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-start gap-6">
              {/* Status Headline */}
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-full ${getStatusStyles(currentResult.result.color).bg}`}
                >
                  {currentResult.result.color === "RED" && <AlertTriangle className="h-8 w-8 text-white" />}
                  {currentResult.result.color === "YELLOW" && <AlertCircle className="h-8 w-8 text-white" />}
                  {currentResult.result.color === "GREEN" && <CheckCircle2 className="h-8 w-8 text-white" />}
                </div>
                <div>
                  <h2 className={`text-2xl font-bold ${getStatusStyles(currentResult.result.color).text}`}>
                    Status: {getStatusLabel(currentResult.result.color)}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {currentResult.result.color === "RED" && "Immediate medical attention required"}
                    {currentResult.result.color === "YELLOW" && "Monitor closely and take precautions"}
                    {currentResult.result.color === "GREEN" && "All vitals within normal range"}
                  </p>
                </div>
              </div>

              {/* Clinical Messages */}
              <div className="flex-1 space-y-2">
                <h3 className="font-semibold text-foreground">Clinical Assessment:</h3>
                <ul className="space-y-1">
                  {currentResult.result.messages.map((message, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span
                        className={`mt-1 h-2 w-2 rounded-full flex-shrink-0 ${
                          message.startsWith("CRITICAL")
                            ? "bg-destructive"
                            : message.startsWith("WARNING")
                              ? "bg-amber-500"
                              : "bg-emerald-500"
                        }`}
                      />
                      <span className="text-foreground">{message}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Emergency Call for Red status */}
              {currentResult.result.color === "RED" && (
                <Button variant="destructive" size="lg" className="gap-2 flex-shrink-0">
                  <Phone className="h-4 w-4" />
                  Emergency Call
                </Button>
              )}
            </div>

            {/* Recorded Vitals Summary */}
            <div className="mt-4 pt-4 border-t border-border/50">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Temperature:</span>
                  <span className="ml-2 font-medium">{currentResult.vitals.temp}°C</span>
                </div>
                <div>
                  <span className="text-muted-foreground">BP:</span>
                  <span className="ml-2 font-medium">
                    {currentResult.vitals.sys}/{currentResult.vitals.dia}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Heart Rate:</span>
                  <span className="ml-2 font-medium">{currentResult.vitals.hr} bpm</span>
                </div>
                <div>
                  <span className="text-muted-foreground">O₂ Sat:</span>
                  <span className="ml-2 font-medium">{currentResult.vitals.o2}%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Input Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Log Vitals</CardTitle>
            <CardDescription>Enter your current readings to receive clinical decision support</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2">
                <Label htmlFor="temp" className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-orange-500" />
                  Temperature (°C)
                </Label>
                <Input
                  id="temp"
                  type="number"
                  step="0.1"
                  placeholder="36.5"
                  value={temperature}
                  onChange={(e) => setTemperature(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">Normal: 36.1 - 37.4°C</p>
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-blue-500" />
                  Blood Pressure (mmHg)
                </Label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="120"
                    value={systolic}
                    onChange={(e) => setSystolic(e.target.value)}
                  />
                  <span className="flex items-center text-muted-foreground">/</span>
                  <Input
                    type="number"
                    placeholder="80"
                    value={diastolic}
                    onChange={(e) => setDiastolic(e.target.value)}
                  />
                </div>
                <p className="text-xs text-muted-foreground">Normal: 90-140 / 60-90</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="hr" className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-red-500" />
                  Heart Rate (bpm)
                </Label>
                <Input
                  id="hr"
                  type="number"
                  placeholder="72"
                  value={heartRate}
                  onChange={(e) => setHeartRate(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">Normal: 60-99 bpm</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="o2" className="flex items-center gap-2">
                  <Wind className="h-4 w-4 text-cyan-500" />
                  O₂ Saturation (%)
                </Label>
                <Input
                  id="o2"
                  type="number"
                  placeholder="98"
                  value={oxygenSaturation}
                  onChange={(e) => setOxygenSaturation(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">Normal: 95-100%</p>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <Button variant="outline" onClick={resetForm}>
                Cancel
              </Button>
              <Button onClick={handleCheckVitals} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Checking...
                  </>
                ) : (
                  "Check Vitals"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Recent Readings</CardTitle>
          <CardDescription>Your logged vitals with date, time, and status output</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : recentReadings.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No readings logged yet.</p>
              <p className="text-sm">Click &quot;Log Today&apos;s Vitals&quot; to record your first reading.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentReadings.map((reading) => {
                const styles = getStatusStyles(reading.status_color as VitalsSeverity)
                return (
                  <div key={reading.id} className={`rounded-lg border p-4 ${styles.border} ${styles.lightBg}`}>
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      {/* Status Badge & DateTime */}
                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-full ${styles.bg}`}>
                          {reading.status_color === "RED" && <AlertTriangle className="h-5 w-5 text-white" />}
                          {reading.status_color === "YELLOW" && <AlertCircle className="h-5 w-5 text-white" />}
                          {reading.status_color === "GREEN" && <CheckCircle2 className="h-5 w-5 text-white" />}
                        </div>
                        <div>
                          <Badge className={`${styles.bg} text-white`}>
                            {getStatusLabel(reading.status_color as VitalsSeverity)}
                          </Badge>
                          <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {formatDateTime(reading.created_at)}
                          </div>
                        </div>
                      </div>

                      {/* Vitals Grid */}
                      <div className="grid flex-1 grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Temp</p>
                          <p className="font-medium text-foreground">{reading.temperature}°C</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">BP</p>
                          <p className="font-medium text-foreground">
                            {reading.systolic}/{reading.diastolic}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">HR</p>
                          <p className="font-medium text-foreground">{reading.heart_rate} bpm</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">O₂</p>
                          <p className="font-medium text-foreground">{reading.oxygen_saturation}%</p>
                        </div>
                      </div>
                    </div>

                    {/* Messages */}
                    <div className="mt-3 pt-3 border-t border-border/30">
                      <ul className="space-y-1">
                        {reading.messages.map((message, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs">
                            <span
                              className={`mt-1 h-1.5 w-1.5 rounded-full flex-shrink-0 ${
                                message.startsWith("CRITICAL")
                                  ? "bg-destructive"
                                  : message.startsWith("WARNING")
                                    ? "bg-amber-500"
                                    : "bg-emerald-500"
                              }`}
                            />
                            <span className="text-muted-foreground">{message}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
