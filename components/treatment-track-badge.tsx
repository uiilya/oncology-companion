import { Badge } from "@/components/ui/badge"
import type { TreatmentTrack } from "@/lib/types"
import { Scissors, Pill, Zap, Shield } from "lucide-react"

interface TreatmentTrackBadgeProps {
  track: TreatmentTrack
}

const trackConfig = {
  surgical: { label: "Surgical Track", icon: Scissors, className: "bg-chart-1/10 text-chart-1 border-chart-1/20" },
  chemo: { label: "Chemo Track", icon: Pill, className: "bg-chart-2/10 text-chart-2 border-chart-2/20" },
  radiation: { label: "Radiation Track", icon: Zap, className: "bg-chart-3/10 text-chart-3 border-chart-3/20" },
  immunotherapy: {
    label: "Immunotherapy Track",
    icon: Shield,
    className: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  },
}

export function TreatmentTrackBadge({ track }: TreatmentTrackBadgeProps) {
  const config = trackConfig[track]
  const Icon = config.icon

  return (
    <Badge variant="outline" className={`gap-1.5 ${config.className}`}>
      <Icon className="h-3.5 w-3.5" />
      {config.label}
    </Badge>
  )
}
