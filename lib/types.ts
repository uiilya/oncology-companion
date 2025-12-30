export type TreatmentPhase = "pre-trip" | "during-trip" | "post-trip"

export type TreatmentTrack = "surgical" | "chemo" | "radiation" | "immunotherapy"

export interface Patient {
  id: string
  name: string
  dateOfBirth: string
  nationality: string
  diagnosis: string
  stage: string
  currentPhase: TreatmentPhase
  treatmentTrack: TreatmentTrack
  nextAppointment?: string
  hospital?: string
}

export interface MedicalDocument {
  id: string
  name: string
  type: "biopsy" | "scan" | "blood-test" | "prescription" | "other"
  uploadDate: string
  status: "processing" | "translated" | "verified"
  originalLanguage: string
  translatedContent?: string
}

export interface TreatmentProtocol {
  id: string
  hospital: string
  country: string
  treatmentType: string
  estimatedCost: number
  currency: string
  duration: string
  successRate?: number
  description: string
}

export interface ConsultationNote {
  id: string
  date: string
  doctor: string
  hospital: string
  summary: string
  keyInstructions: string[]
  audioUrl?: string
  translatedSummary?: string
}

export interface Accommodation {
  id: string
  name: string
  type: "hotel" | "apartment" | "serviced-residence"
  distanceToHospital: string
  pricePerNight: number
  currency: string
  hasKitchen: boolean
  hygieneRating: number
  immunoSafe: boolean
  amenities: string[]
  image: string
}

export interface Restaurant {
  id: string
  name: string
  cuisine: string
  halalCertified: boolean
  hygieneRating: number
  lowBacterialRisk: boolean
  distance: string
  priceRange: string
  image: string
}

export interface VitalReading {
  id: string
  date: string
  temperature: number
  bloodPressure: { systolic: number; diastolic: number }
  heartRate: number
  oxygenSaturation: number
  notes?: string
  alert?: "normal" | "warning" | "critical"
}

export interface LabResult {
  id: string
  testDate: string
  labName: string
  testType: string
  results: { name: string; value: string; unit: string; normalRange: string; status: "normal" | "low" | "high" }[]
  formattedForDoctor: boolean
}

export interface Expense {
  id: string
  category: "treatment" | "accommodation" | "food" | "transport" | "other"
  description: string
  amount: number
  currency: string
  date: string
}
