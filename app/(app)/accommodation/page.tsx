"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { mockAccommodations } from "@/lib/mock-data"
import { MapPin, Shield, ChefHat, Star, Check, ExternalLink } from "lucide-react"
import Image from "next/image"

export default function AccommodationPage() {
  const [immunoSafeOnly, setImmunoSafeOnly] = useState(true)
  const [hasKitchenOnly, setHasKitchenOnly] = useState(false)

  const filteredAccommodations = mockAccommodations.filter((acc) => {
    if (immunoSafeOnly && !acc.immunoSafe) return false
    if (hasKitchenOnly && !acc.hasKitchen) return false
    return true
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Immuno-Safe Accommodation</h1>
        <p className="text-muted-foreground">
          Find verified, hygiene-certified stays suitable for immunocompromised patients
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-6 p-4">
          <div className="flex items-center gap-3">
            <Switch id="immuno-safe" checked={immunoSafeOnly} onCheckedChange={setImmunoSafeOnly} />
            <Label htmlFor="immuno-safe" className="flex items-center gap-2 cursor-pointer">
              <Shield className="h-4 w-4 text-success" />
              Immuno-Safe Only
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch id="has-kitchen" checked={hasKitchenOnly} onCheckedChange={setHasKitchenOnly} />
            <Label htmlFor="has-kitchen" className="flex items-center gap-2 cursor-pointer">
              <ChefHat className="h-4 w-4 text-primary" />
              Private Kitchen
            </Label>
          </div>
          <Badge variant="secondary">{filteredAccommodations.length} options found</Badge>
        </CardContent>
      </Card>

      {/* Accommodation Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredAccommodations.map((acc) => (
          <Card key={acc.id} className="overflow-hidden">
            <div className="relative h-48">
              <Image src={acc.image || "/placeholder.svg"} alt={acc.name} fill className="object-cover" />
              {acc.immunoSafe && (
                <Badge className="absolute top-3 left-3 gap-1 bg-success text-success-foreground">
                  <Shield className="h-3 w-3" />
                  Immuno-Safe
                </Badge>
              )}
            </div>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{acc.name}</CardTitle>
                  <CardDescription className="flex items-center gap-1 mt-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {acc.distanceToHospital} from hospital
                  </CardDescription>
                </div>
                <Badge variant="outline" className="capitalize">
                  {acc.type}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < acc.hygieneRating ? "text-chart-3 fill-chart-3" : "text-muted"}`}
                    />
                  ))}
                  <span className="text-sm text-muted-foreground ml-1">Hygiene</span>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-foreground">${acc.pricePerNight}</span>
                  <span className="text-sm text-muted-foreground">/night</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {acc.amenities.slice(0, 3).map((amenity) => (
                  <Badge key={amenity} variant="secondary" className="gap-1 text-xs">
                    <Check className="h-3 w-3" />
                    {amenity}
                  </Badge>
                ))}
                {acc.amenities.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{acc.amenities.length - 3} more
                  </Badge>
                )}
              </div>

              <Button className="w-full gap-2">
                View Details
                <ExternalLink className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
