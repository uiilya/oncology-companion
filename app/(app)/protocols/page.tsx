"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { mockProtocols } from "@/lib/mock-data"
import { Building2, DollarSign, Clock, TrendingUp, CheckCircle, ArrowRight } from "lucide-react"

export default function ProtocolsPage() {
  const [selectedProtocols, setSelectedProtocols] = useState<string[]>([mockProtocols[0].id, mockProtocols[1].id])

  const toggleProtocol = (id: string) => {
    setSelectedProtocols((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : prev.length < 3 ? [...prev, id] : prev,
    )
  }

  const selectedData = mockProtocols.filter((p) => selectedProtocols.includes(p.id))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Protocol Comparator</h1>
        <p className="text-muted-foreground">Compare treatment proposals from different hospitals side-by-side</p>
      </div>

      {/* Protocol Selection */}
      <div className="grid gap-4 md:grid-cols-3">
        {mockProtocols.map((protocol) => (
          <Card
            key={protocol.id}
            className={`cursor-pointer transition-all ${
              selectedProtocols.includes(protocol.id) ? "ring-2 ring-primary border-primary" : "hover:border-primary/50"
            }`}
            onClick={() => toggleProtocol(protocol.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
                {selectedProtocols.includes(protocol.id) && <CheckCircle className="h-5 w-5 text-primary" />}
              </div>
              <CardTitle className="text-lg mt-3">{protocol.hospital}</CardTitle>
              <CardDescription>{protocol.country}</CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary" className="mb-3">
                {protocol.treatmentType}
              </Badge>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Est. Cost</span>
                  <span className="font-semibold text-foreground">${protocol.estimatedCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium text-foreground">{protocol.duration}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Comparison Table */}
      {selectedData.length >= 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Side-by-Side Comparison</CardTitle>
            <CardDescription>Comparing {selectedData.length} treatment protocols</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="py-3 text-left text-sm font-medium text-muted-foreground">Criteria</th>
                    {selectedData.map((p) => (
                      <th key={p.id} className="py-3 text-left text-sm font-medium text-foreground">
                        {p.hospital}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr>
                    <td className="py-4 text-sm text-muted-foreground">Treatment Type</td>
                    {selectedData.map((p) => (
                      <td key={p.id} className="py-4">
                        <Badge variant="outline">{p.treatmentType}</Badge>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 text-sm text-muted-foreground">Estimated Cost</td>
                    {selectedData.map((p) => (
                      <td key={p.id} className="py-4">
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                          <span className="font-semibold text-foreground">${p.estimatedCost.toLocaleString()}</span>
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 text-sm text-muted-foreground">Duration</td>
                    {selectedData.map((p) => (
                      <td key={p.id} className="py-4">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-foreground">{p.duration}</span>
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 text-sm text-muted-foreground">Success Rate</td>
                    {selectedData.map((p) => (
                      <td key={p.id} className="py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-success" />
                            <span className="font-semibold text-foreground">{p.successRate}%</span>
                          </div>
                          <Progress value={p.successRate} className="h-1.5" />
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 text-sm text-muted-foreground">Description</td>
                    {selectedData.map((p) => (
                      <td key={p.id} className="py-4 text-sm text-foreground max-w-xs">
                        {p.description}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline">Download Report</Button>
              <Button className="gap-2">
                Request Consultation <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
