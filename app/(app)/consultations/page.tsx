"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { mockConsultations } from "@/lib/mock-data"
import { Video, Play, FileText, Languages, Calendar, User, Building2, CheckCircle } from "lucide-react"

export default function ConsultationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Virtual Consultation Scribe</h1>
        <p className="text-muted-foreground">
          Record consultations and get AI-translated summaries in Bahasa Indonesia
        </p>
      </div>

      {/* New Consultation CTA */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="flex flex-col md:flex-row items-center justify-between gap-4 p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Video className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Start Recording</h3>
              <p className="text-sm text-muted-foreground">Record your next video consultation for AI transcription</p>
            </div>
          </div>
          <Button size="lg" className="gap-2">
            <Play className="h-4 w-4" />
            New Recording
          </Button>
        </CardContent>
      </Card>

      {/* Past Consultations */}
      <Card>
        <CardHeader>
          <CardTitle>Past Consultations</CardTitle>
          <CardDescription>Review recorded consultations and translated summaries</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockConsultations.map((consultation) => (
            <div key={consultation.id} className="rounded-lg border p-4">
              <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                <div className="flex-1 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="secondary" className="gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(consultation.date).toLocaleDateString()}
                    </Badge>
                    <Badge variant="outline" className="gap-1">
                      <User className="h-3 w-3" />
                      {consultation.doctor}
                    </Badge>
                    <Badge variant="outline" className="gap-1">
                      <Building2 className="h-3 w-3" />
                      {consultation.hospital}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Summary (English)</h4>
                      <p className="text-foreground">{consultation.summary}</p>
                    </div>

                    {consultation.translatedSummary && (
                      <div className="bg-muted p-3 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <Languages className="h-4 w-4 text-primary" />
                          <h4 className="text-sm font-medium text-foreground">Bahasa Indonesia</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">{consultation.translatedSummary}</p>
                      </div>
                    )}

                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">Key Instructions</h4>
                      <ul className="space-y-1.5">
                        {consultation.keyInstructions.map((instruction, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-foreground">
                            <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                            {instruction}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex lg:flex-col gap-2">
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Play className="h-4 w-4" />
                    Play Audio
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <FileText className="h-4 w-4" />
                    Full Transcript
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
