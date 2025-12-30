"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { mockRestaurants } from "@/lib/mock-data"
import { UtensilsCrossed, MapPin, Shield, Star, Check, Navigation } from "lucide-react"
import Image from "next/image"

export default function FoodPage() {
  const [halalOnly, setHalalOnly] = useState(true)
  const [lowRiskOnly, setLowRiskOnly] = useState(true)

  const filteredRestaurants = mockRestaurants.filter((r) => {
    if (halalOnly && !r.halalCertified) return false
    if (lowRiskOnly && !r.lowBacterialRisk) return false
    return true
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Halal & Hygiene Food Radar</h1>
        <p className="text-muted-foreground">
          Safe dining options for immunocompromised patients with Halal requirements
        </p>
      </div>

      {/* Safety Notice */}
      <Card className="border-warning bg-warning/5">
        <CardContent className="flex items-start gap-4 p-4">
          <Shield className="h-6 w-6 text-warning flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground">Food Safety for Chemo Patients</h4>
            <p className="text-sm text-muted-foreground mt-1">
              Avoid raw foods, sushi, salads, and undercooked meats. Choose well-cooked, hot meals from verified
              hygienic establishments.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-6 p-4">
          <div className="flex items-center gap-3">
            <Switch id="halal" checked={halalOnly} onCheckedChange={setHalalOnly} />
            <Label htmlFor="halal" className="flex items-center gap-2 cursor-pointer">
              <Check className="h-4 w-4 text-success" />
              Halal Certified
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch id="low-risk" checked={lowRiskOnly} onCheckedChange={setLowRiskOnly} />
            <Label htmlFor="low-risk" className="flex items-center gap-2 cursor-pointer">
              <Shield className="h-4 w-4 text-primary" />
              Low Bacterial Risk
            </Label>
          </div>
          <Badge variant="secondary">{filteredRestaurants.length} restaurants found</Badge>
        </CardContent>
      </Card>

      {/* Restaurant List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredRestaurants.map((restaurant) => (
          <Card key={restaurant.id} className="overflow-hidden">
            <div className="relative h-36">
              <Image src={restaurant.image || "/placeholder.svg"} alt={restaurant.name} fill className="object-cover" />
              <div className="absolute top-3 left-3 flex gap-2">
                {restaurant.halalCertified && <Badge className="bg-success text-success-foreground">Halal</Badge>}
                {restaurant.lowBacterialRisk && <Badge className="bg-primary text-primary-foreground">Low Risk</Badge>}
              </div>
            </div>
            <CardContent className="p-4 space-y-3">
              <div>
                <h3 className="font-semibold text-foreground">{restaurant.name}</h3>
                <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-muted-foreground">{restaurant.distance}</span>
                </div>
                <span className="text-muted-foreground">{restaurant.priceRange}</span>
              </div>

              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < restaurant.hygieneRating ? "text-chart-3 fill-chart-3" : "text-muted"}`}
                  />
                ))}
                <span className="text-xs text-muted-foreground ml-1">Hygiene Rating</span>
              </div>

              <div className="flex gap-2 pt-2">
                <Button size="sm" className="flex-1 gap-1">
                  <Navigation className="h-3.5 w-3.5" />
                  Directions
                </Button>
                <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                  Menu
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredRestaurants.length === 0 && (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center p-8 text-center">
              <UtensilsCrossed className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="font-medium text-foreground">No restaurants match your filters</h3>
              <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters to see more options</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
