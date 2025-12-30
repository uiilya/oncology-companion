"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { mockLabResults } from "@/lib/mock-data"
import { TestTube, Upload, Send, CheckCircle, ArrowUp, ArrowDown, Minus, Building2, Calendar } from "lucide-react"

const statusIcons = {
  normal: { icon: Minus, className: "text-success" },
  low: { icon: ArrowDown, className: "text-warning" },
  high: { icon: ArrowUp, className: "text-destructive" },
}

export default function LabsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Hybrid Lab Integration</h1>
          <p className="text-muted-foreground">Format Indonesian lab results for your Malaysian doctor</p>
        </div>
        <Button className="gap-2">
          <Upload className="h-4 w-4" />
          Upload Lab Results
        </Button>
      </div>

      {/* Integration Info */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <TestTube className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Supported Labs in Indonesia</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Prodia, Siloam Labs, RS Cipto Mangunkusumo, RSUPN Dr. Kariadi
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lab Results */}
      <div className="space-y-4">
        {mockLabResults.map((result) => (
          <Card key={result.id}>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {result.testType}
                    {result.formattedForDoctor && (
                      <Badge className="bg-success/10 text-success border-success/20 gap-1">
                        <CheckCircle className="h-3 w-3" />
                        Formatted
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription className="flex flex-wrap items-center gap-3 mt-1">
                    <span className="flex items-center gap-1">
                      <Building2 className="h-3.5 w-3.5" />
                      {result.labName}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(result.testDate).toLocaleDateString()}
                    </span>
                  </CardDescription>
                </div>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Send className="h-4 w-4" />
                  Send to Doctor
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="py-2 text-left font-medium text-muted-foreground">Test</th>
                      <th className="py-2 text-left font-medium text-muted-foreground">Result</th>
                      <th className="py-2 text-left font-medium text-muted-foreground">Normal Range</th>
                      <th className="py-2 text-left font-medium text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {result.results.map((item, index) => {
                      const Status = statusIcons[item.status]
                      return (
                        <tr key={index}>
                          <td className="py-3 font-medium text-foreground">{item.name}</td>
                          <td className="py-3 text-foreground">
                            {item.value} <span className="text-muted-foreground">{item.unit}</span>
                          </td>
                          <td className="py-3 text-muted-foreground">{item.normalRange}</td>
                          <td className="py-3">
                            <div className="flex items-center gap-2">
                              <Status.icon className={`h-4 w-4 ${Status.className}`} />
                              <span className={`capitalize ${Status.className}`}>{item.status}</span>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Interpretation for doctor */}
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <h4 className="font-medium text-foreground mb-2">Doctor&apos;s Summary</h4>
                <p className="text-sm text-muted-foreground">
                  Patient shows expected post-chemotherapy blood count changes. WBC slightly below normal (common after
                  Cycle 1). Mild anemia noted. Recommend monitoring and possible G-CSF if WBC drops further. Patient
                  should avoid infection exposure.
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
