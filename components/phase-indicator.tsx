"use client"

import { cn } from "@/lib/utils"
import type { TreatmentPhase } from "@/lib/types"
import { Plane, Building2, Home } from "lucide-react"

interface PhaseIndicatorProps {
  currentPhase: TreatmentPhase
}

const phases = [
  { id: "pre-trip", label: "Pre-Trip", icon: Plane },
  { id: "during-trip", label: "During Treatment", icon: Building2 },
  { id: "post-trip", label: "Post-Trip", icon: Home },
]

export function PhaseIndicator({ currentPhase }: PhaseIndicatorProps) {
  const currentIndex = phases.findIndex((p) => p.id === currentPhase)

  return (
    <div className="flex items-center justify-between rounded-xl bg-card p-4 shadow-sm border">
      {phases.map((phase, index) => {
        const Icon = phase.icon
        const isActive = phase.id === currentPhase
        const isComplete = index < currentIndex

        return (
          <div key={phase.id} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-2">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full transition-colors",
                  isActive && "bg-primary text-primary-foreground",
                  isComplete && "bg-primary/20 text-primary",
                  !isActive && !isComplete && "bg-muted text-muted-foreground",
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
              <span
                className={cn(
                  "text-xs font-medium text-center",
                  isActive && "text-primary",
                  !isActive && "text-muted-foreground",
                )}
              >
                {phase.label}
              </span>
            </div>
            {index < phases.length - 1 && (
              <div className={cn("mx-2 h-0.5 flex-1", index < currentIndex ? "bg-primary" : "bg-muted")} />
            )}
          </div>
        )
      })}
    </div>
  )
}
