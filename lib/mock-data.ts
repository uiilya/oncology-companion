import type {
  Patient,
  MedicalDocument,
  TreatmentProtocol,
  ConsultationNote,
  Accommodation,
  Restaurant,
  VitalReading,
  LabResult,
  Expense,
} from "./types"

export const mockPatient: Patient = {
  id: "1",
  name: "Siti Nurhaliza",
  dateOfBirth: "1985-03-15",
  nationality: "Indonesian",
  diagnosis: "Breast Cancer",
  stage: "Stage II",
  currentPhase: "during-trip",
  treatmentTrack: "chemo",
  nextAppointment: "2024-12-15T10:00:00",
  hospital: "Sunway Medical Centre",
}

export const mockDocuments: MedicalDocument[] = [
  {
    id: "1",
    name: "Biopsy Report - RSUP Cipto",
    type: "biopsy",
    uploadDate: "2024-11-20",
    status: "translated",
    originalLanguage: "Indonesian",
    translatedContent: "Invasive ductal carcinoma, Grade 2, ER+/PR+/HER2-",
  },
  {
    id: "2",
    name: "PET-CT Scan Results",
    type: "scan",
    uploadDate: "2024-11-22",
    status: "verified",
    originalLanguage: "Indonesian",
    translatedContent: "No distant metastasis detected. Primary tumor size: 2.3cm",
  },
  {
    id: "3",
    name: "Blood Panel - Prodia Lab",
    type: "blood-test",
    uploadDate: "2024-12-01",
    status: "processing",
    originalLanguage: "Indonesian",
  },
]

export const mockProtocols: TreatmentProtocol[] = [
  {
    id: "1",
    hospital: "Sunway Medical Centre",
    country: "Malaysia",
    treatmentType: "Chemotherapy + Surgery",
    estimatedCost: 45000,
    currency: "USD",
    duration: "4-6 months",
    successRate: 92,
    description: "Neo-adjuvant chemotherapy followed by breast-conserving surgery",
  },
  {
    id: "2",
    hospital: "Gleneagles Kuala Lumpur",
    country: "Malaysia",
    treatmentType: "Surgery + Radiation",
    estimatedCost: 52000,
    currency: "USD",
    duration: "3-4 months",
    successRate: 89,
    description: "Mastectomy with immediate reconstruction and adjuvant radiation",
  },
  {
    id: "3",
    hospital: "Prince Court Medical Centre",
    country: "Malaysia",
    treatmentType: "Targeted Therapy + Chemo",
    estimatedCost: 68000,
    currency: "USD",
    duration: "6-8 months",
    successRate: 94,
    description: "Combination targeted therapy with dose-dense chemotherapy",
  },
]

export const mockConsultations: ConsultationNote[] = [
  {
    id: "1",
    date: "2024-11-25",
    doctor: "Dr. Ahmad Razif",
    hospital: "Sunway Medical Centre",
    summary: "Initial consultation completed. Recommended neo-adjuvant chemotherapy to shrink tumor before surgery.",
    keyInstructions: [
      "Start chemotherapy on December 5th",
      "Blood tests required 3 days before each cycle",
      "Avoid raw foods and crowded places",
      "Report any fever above 38°C immediately",
    ],
    translatedSummary:
      "Konsultasi awal selesai. Direkomendasikan kemoterapi neo-adjuvan untuk mengecilkan tumor sebelum operasi.",
  },
]

export const mockAccommodations: Accommodation[] = [
  {
    id: "1",
    name: "Sunway Resort Suites",
    type: "serviced-residence",
    distanceToHospital: "500m",
    pricePerNight: 120,
    currency: "USD",
    hasKitchen: true,
    hygieneRating: 5,
    immunoSafe: true,
    amenities: ["Full Kitchen", "Daily Cleaning", "Air Purifier", "Laundry", "Hospital Shuttle"],
    image: "/luxury-serviced-apartment-modern-kitchen.jpg",
  },
  {
    id: "2",
    name: "Tropicana Medical Suites",
    type: "apartment",
    distanceToHospital: "1.2km",
    pricePerNight: 85,
    currency: "USD",
    hasKitchen: true,
    hygieneRating: 4,
    immunoSafe: true,
    amenities: ["Kitchenette", "Weekly Cleaning", "Quiet Location", "Grocery Nearby"],
    image: "/modern-apartment-building-tropical.jpg",
  },
  {
    id: "3",
    name: "Sunway Pyramid Hotel",
    type: "hotel",
    distanceToHospital: "800m",
    pricePerNight: 95,
    currency: "USD",
    hasKitchen: false,
    hygieneRating: 5,
    immunoSafe: false,
    amenities: ["Room Service", "Pool", "Gym", "Connected to Mall"],
    image: "/luxury-hotel-room-modern.jpg",
  },
]

export const mockRestaurants: Restaurant[] = [
  {
    id: "1",
    name: "Madam Kwan's",
    cuisine: "Malaysian",
    halalCertified: true,
    hygieneRating: 5,
    lowBacterialRisk: true,
    distance: "600m",
    priceRange: "$$",
    image: "/malaysian-restaurant-halal-food.jpg",
  },
  {
    id: "2",
    name: "The Chicken Rice Shop",
    cuisine: "Malaysian-Chinese",
    halalCertified: true,
    hygieneRating: 5,
    lowBacterialRisk: true,
    distance: "800m",
    priceRange: "$",
    image: "/chicken-rice-restaurant-clean.jpg",
  },
  {
    id: "3",
    name: "Sushi Zanmai",
    cuisine: "Japanese",
    halalCertified: false,
    hygieneRating: 5,
    lowBacterialRisk: false,
    distance: "700m",
    priceRange: "$$$",
    image: "/japanese-sushi-restaurant.png",
  },
]

export const mockVitals: VitalReading[] = [
  {
    id: "1",
    date: "2024-12-10",
    temperature: 36.8,
    bloodPressure: { systolic: 118, diastolic: 76 },
    heartRate: 72,
    oxygenSaturation: 98,
    alert: "normal",
  },
  {
    id: "2",
    date: "2024-12-09",
    temperature: 37.2,
    bloodPressure: { systolic: 122, diastolic: 78 },
    heartRate: 78,
    oxygenSaturation: 97,
    alert: "normal",
  },
  {
    id: "3",
    date: "2024-12-08",
    temperature: 38.2,
    bloodPressure: { systolic: 130, diastolic: 85 },
    heartRate: 95,
    oxygenSaturation: 96,
    notes: "Mild fever reported after chemo cycle 2",
    alert: "warning",
  },
]

export const mockLabResults: LabResult[] = [
  {
    id: "1",
    testDate: "2024-12-08",
    labName: "Prodia Laboratory Jakarta",
    testType: "Complete Blood Count",
    formattedForDoctor: true,
    results: [
      { name: "WBC", value: "3.2", unit: "x10³/µL", normalRange: "4.5-11.0", status: "low" },
      { name: "RBC", value: "4.1", unit: "x10⁶/µL", normalRange: "4.0-5.5", status: "normal" },
      { name: "Hemoglobin", value: "11.8", unit: "g/dL", normalRange: "12.0-16.0", status: "low" },
      { name: "Platelets", value: "145", unit: "x10³/µL", normalRange: "150-400", status: "low" },
    ],
  },
]

export const mockExpenses: Expense[] = [
  { id: "1", category: "treatment", description: "Chemo Cycle 1", amount: 8500, currency: "USD", date: "2024-12-05" },
  {
    id: "2",
    category: "accommodation",
    description: "Sunway Resort - 14 nights",
    amount: 1680,
    currency: "USD",
    date: "2024-12-01",
  },
  { id: "3", category: "food", description: "Weekly groceries", amount: 120, currency: "USD", date: "2024-12-08" },
  { id: "4", category: "transport", description: "Airport transfer", amount: 45, currency: "USD", date: "2024-12-01" },
]
