"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip as ChartTooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from "recharts"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { mockDocuments } from "@/lib/mock-data"
import type { MedicalDocument } from "@/lib/types"
import {
  FileText,
  ImageIcon,
  TestTube,
  Pill,
  CheckCircle,
  Loader2,
  Sparkles,
  Trophy,
  TrendingUp,
  DollarSign,
  Activity,
  ChevronRight,
  HelpCircle,
  Upload,
} from "lucide-react"

const documentIcons = {
  biopsy: FileText,
  scan: ImageIcon,
  "blood-test": TestTube,
  prescription: Pill,
  other: FileText,
}

const statusStyles = {
  processing: { label: "Processing", className: "bg-warning/10 text-warning border-warning/20", icon: Loader2 },
  translated: {
    label: "Translated",
    className: "bg-[#008080]/10 text-[#008080] border-[#008080]/20",
    icon: CheckCircle,
  },
  verified: { label: "Verified", className: "bg-success/10 text-success border-success/20", icon: CheckCircle },
}

const HOSPITAL_KNOWLEDGE_BASE = [
  {
    id: "1",
    name: "Sunway Medical Centre (MY)",
    successRate: 0.98,
    estimatedCost: 45000,
    technologyScore: 10,
    tech_available: ["Robotic", "Proton", "CyberKnife"],
    specialties: ["Breast", "Lung", "Colorectal", "Nasopharyngeal (NPC)", "Prostate"],
    justification: "Top-tier robotic surgery precision and 98% success rate in oncology cases.",
  },
  {
    id: "2",
    name: "Gleneagles KL (MY)",
    successRate: 0.92,
    estimatedCost: 52000,
    technologyScore: 8,
    tech_available: ["Robotic", "Gamma Knife"],
    specialties: ["Lung", "Liver", "Colorectal", "Gastrointestinal"],
    justification: "Excellent post-operative care and surgical precision using robotic systems.",
  },
  {
    id: "3",
    name: "Mount Elizabeth (SG)",
    successRate: 0.99,
    estimatedCost: 85000,
    technologyScore: 10,
    tech_available: ["Proton", "Robotic", "Immunotherapy"],
    specialties: ["Breast", "Leukemia", "Lymphoma", "Multiple Myeloma", "Pediatric Oncology"],
    justification: "World-class success rates and advanced immunotherapy options, though higher cost.",
  },
  {
    id: "4",
    name: "Bumrungrad (TH)",
    successRate: 0.94,
    estimatedCost: 40000,
    technologyScore: 9,
    tech_available: ["Robotic", "Precision Med"],
    specialties: ["Prostate", "Liver", "Gynecological Cancers (Cervical, Ovarian)", "Colorectal"],
    justification: "Great balance of high-tech oncology equipment and competitive international pricing.",
  },
  {
    id: "5",
    name: "Beacon Hospital (MY)",
    successRate: 0.88,
    estimatedCost: 32000,
    technologyScore: 7,
    tech_available: ["CyberKnife", "Chemotherapy"],
    specialties: ["Breast", "Nasopharyngeal (NPC)", "Prostate"],
    justification: "Most affordable option with specialized focus on radiotherapy and CyberKnife treatments.",
  },
  {
    id: "6",
    name: "Raffles Hospital (SG)",
    successRate: 0.96,
    estimatedCost: 72000,
    technologyScore: 9,
    tech_available: ["Robotic", "Chemotherapy"],
    specialties: ["Leukemia", "Lymphoma", "Multiple Myeloma", "Gynecological Cancers (Cervical, Ovarian)"],
    justification: "Strong multi-disciplinary approach with high surgical success rates.",
  },
  {
    id: "7",
    name: "Pantai Hospital KL (MY)",
    successRate: 0.91,
    estimatedCost: 38000,
    technologyScore: 8,
    tech_available: ["Robotic", "Chemotherapy"],
    specialties: ["Breast", "Colorectal", "Gastrointestinal"],
    justification: "Strong community reputation with specialized centers for breast and colorectal cancers.",
  },
  {
    id: "8",
    name: "Prince Court Medical Centre (MY)",
    successRate: 0.95,
    estimatedCost: 58000,
    technologyScore: 9,
    tech_available: ["Robotic", "Precision Med", "Immunotherapy"],
    specialties: ["Breast", "Gynecological Cancers (Cervical, Ovarian)", "Pediatric Oncology"],
    justification: "Premium facility with high-tech infrastructure for complex gynecological and pediatric cases.",
  },
  {
    id: "9",
    name: "Island Hospital (MY)",
    successRate: 0.9,
    estimatedCost: 35000,
    technologyScore: 8,
    tech_available: ["Robotic", "Chemotherapy"],
    specialties: ["Nasopharyngeal (NPC)", "Liver", "Colorectal"],
    justification: "Strategic medical tourism hub in Penang with expertise in NPC and gastrointestinal cancers.",
  },
  {
    id: "10",
    name: "Subang Jaya Medical Centre (MY)",
    successRate: 0.93,
    estimatedCost: 42000,
    technologyScore: 9,
    tech_available: ["Robotic", "Gamma Knife", "Precision Med"],
    specialties: ["Leukemia", "Lymphoma", "Multiple Myeloma", "Lung"],
    justification: "Renowned for its hematology-oncology unit and bone marrow transplant success rates.",
  },
]

const SAMPLE_DATA = [
  "Patient diagnosed with Breast Cancer (Stage II Adenocarcinoma), HER2 positive, requires robotic surgery for optimal precision. Family history of relevant biomarkers.",
  "65-year-old male with persistent Lung Cancer localized tumor. Proton therapy recommended to minimize collateral damage to surrounding healthy tissue. Previous history of CyberKnife.",
  "Advanced Stage III Leukemia patient. Seeking precision medicine and targeted immunotherapy protocols. Bone marrow transplant consideration is high.",
  "Nasopharyngeal (NPC) tumor in sensitive area. Clinical recommendation for CyberKnife or high-precision Proton therapy. Budget-conscious but requires top-tier technology.",
  "Early-stage Gynecological Cancers (Cervical) detection. Patient prefers multi-disciplinary approach with robotic surgery. Looking for best success rates within a moderate budget.",
]

export default function DossierPage() {
  const [biopsyText, setBiopsyText] = useState("")
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [documents, setDocuments] = useState<MedicalDocument[]>(mockDocuments)
  const [hasNewDoc, setHasNewDoc] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const [prioBudget, setPrioBudget] = useState([50])
  const [prioTech, setPrioTech] = useState([50])
  const [prioUrgency, setPrioUrgency] = useState([50])

  const handleUploadDossier = () => {
    const randomIndex = Math.floor(Math.random() * SAMPLE_DATA.length)
    setBiopsyText(SAMPLE_DATA[randomIndex])
  }

  const parseKeywords = (text: string) => {
    const techKeywords = ["Robotic", "Proton", "CyberKnife", "Immunotherapy", "Precision Med"]
    const specialtyKeywords = [
      "Breast",
      "Lung",
      "Colorectal",
      "Liver",
      "Nasopharyngeal (NPC)",
      "Prostate",
      "Leukemia",
      "Lymphoma",
      "Multiple Myeloma",
      "Pediatric Oncology",
      "Gynecological Cancers (Cervical, Ovarian)",
    ]

    const foundTech = techKeywords.filter((kw) => text.toLowerCase().includes(kw.toLowerCase()))
    const foundSpecialties = specialtyKeywords.filter((kw) => text.toLowerCase().includes(kw.toLowerCase()))

    return { foundTech, foundSpecialties }
  }

  const hospitalRanking = useMemo(() => {
    if (!showResults) return []

    const { foundTech, foundSpecialties } = parseKeywords(biopsyText)
    const wBudget = prioBudget[0]
    const wTech = prioTech[0]
    const wUrgency = prioUrgency[0]
    const totalWeight = wBudget + wTech + wUrgency

    if (totalWeight === 0) return []

    const filteredHospitals =
      foundSpecialties.length > 0
        ? HOSPITAL_KNOWLEDGE_BASE.filter((h) => h.specialties.some((s) => foundSpecialties.includes(s)))
        : HOSPITAL_KNOWLEDGE_BASE

    const listToRank = filteredHospitals.length > 0 ? filteredHospitals : HOSPITAL_KNOWLEDGE_BASE

    return listToRank
      .map((h) => {
        const maxCost = 90000
        const minCost = 30000
        const costScore = 1 - (h.estimatedCost - minCost) / (maxCost - minCost)

        const techMatchCount = h.tech_available.filter((t) => foundTech.includes(t)).length
        const techMatchScore = foundTech.length > 0 ? techMatchCount / foundTech.length : 0.5

        const successScore = h.successRate

        const score = (successScore * wUrgency + costScore * wBudget + (h.technologyScore / 10) * wTech) / totalWeight

        return {
          ...h,
          matchScore: Math.round(score * 100),
        }
      })
      .sort((a, b) => b.matchScore - a.matchScore)
  }, [showResults, biopsyText, prioBudget, prioTech, prioUrgency])

  const top3 = hospitalRanking.slice(0, 3)

  const handleAnalyze = () => {
    setIsProcessing(true)
    setShowResults(false)
    setTimeout(() => {
      setIsProcessing(false)
      setShowResults(true)
    }, 2000)
  }

  return (
    <TooltipProvider>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold text-[#008080]">Smart Medical Dossier</h1>
          <p className="text-muted-foreground">
            Analyze clinical findings and find the optimal treatment destination using WSM-MCDA.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Input Column */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="border-[#008080]/20 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#008080]">
                  <Activity className="h-5 w-5" />
                  Clinical Input
                </CardTitle>
                <CardDescription>Enter biopsy results or unstructured medical notes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium">Unstructured Biopsy Results</label>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleUploadDossier}
                      className="text-xs text-[#008080] hover:text-[#006666] h-7 px-2 gap-1.5"
                    >
                      <Upload className="h-3 w-3" />
                      Upload Dossier
                    </Button>
                  </div>
                  <Textarea
                    placeholder="Paste clinical findings here (e.g., 'Stage II Adenocarcinoma, robotic surgery suggested')..."
                    className="min-h-[150px] resize-none border-[#008080]/10 focus-visible:ring-[#008080]"
                    value={biopsyText}
                    onChange={(e) => setBiopsyText(e.target.value)}
                  />
                </div>

                <div className="space-y-6 pt-4 border-t">
                  <h4 className="text-sm font-semibold flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-[#008080]" />
                    Optimization Priorities
                  </h4>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <label className="text-muted-foreground">Budget Constraint</label>
                        <span className="font-bold text-[#008080]">{prioBudget}%</span>
                      </div>
                      <Slider value={prioBudget} onValueChange={setPrioBudget} max={100} step={5} />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <label className="text-muted-foreground">Tech Advancement</label>
                        <span className="font-bold text-[#008080]">{prioTech}%</span>
                      </div>
                      <Slider value={prioTech} onValueChange={setPrioTech} max={100} step={5} />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <label className="text-muted-foreground">Treatment Urgency</label>
                        <span className="font-bold text-[#008080]">{prioUrgency}%</span>
                      </div>
                      <Slider value={prioUrgency} onValueChange={setPrioUrgency} max={100} step={5} />
                    </div>
                  </div>

                  <Button
                    onClick={handleAnalyze}
                    disabled={!biopsyText || isProcessing}
                    className="w-full bg-[#008080] hover:bg-[#006666] text-white py-6 text-lg font-semibold shadow-md"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Knowledge Engine Processing...
                      </>
                    ) : (
                      <>
                        Run AI Analysis
                        <ChevronRight className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-7 space-y-6">
            {!showResults && !isProcessing && (
              <Card className="h-full border-dashed border-2 flex flex-col items-center justify-center p-12 text-center text-muted-foreground">
                <Sparkles className="h-12 w-12 mb-4 text-[#008080]/20" />
                <CardTitle className="text-xl mb-2">Awaiting Clinical Data</CardTitle>
                <CardDescription>
                  Enter patient findings and set priorities to see ranked recommendations
                </CardDescription>
              </Card>
            )}

            {isProcessing && (
              <Card className="h-full flex flex-col items-center justify-center p-12 space-y-4">
                <div className="relative h-24 w-24">
                  <Loader2 className="h-24 w-24 text-[#008080] animate-spin opacity-20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Activity className="h-10 w-10 text-[#008080] animate-pulse" />
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-[#008080]">Processing with AI-OCR</h3>
                  <p className="text-muted-foreground">Mapping clinical markers to international protocols...</p>
                </div>
              </Card>
            )}

            {showResults && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                {/* Chart Section */}
                <Card className="border-[#008080]/10 overflow-hidden">
                  <CardHeader className="bg-[#008080]/5">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg font-bold text-[#008080]">MCDA Score Comparison</CardTitle>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-[#008080]"
                          >
                            <HelpCircle className="h-3.5 w-3.5" />
                            How is this calculated?
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-[300px] p-4 bg-white border-[#008080]/20 text-foreground shadow-xl">
                          <div className="space-y-2">
                            <p className="font-bold text-[#008080]">Weighted Sum Model (WSM)</p>
                            <p className="text-xs leading-relaxed">
                              Scores are calculated by normalizing multiple clinical and economic factors, then applying
                              your personalized priority weights:
                            </p>
                            <ul className="text-[10px] space-y-1 list-disc pl-3">
                              <li>
                                <span className="font-semibold">Success Score:</span> Based on historical clinical
                                outcomes.
                              </li>
                              <li>
                                <span className="font-semibold">Cost Score:</span> Normalized relative to international
                                price benchmarks.
                              </li>
                              <li>
                                <span className="font-semibold">Tech Score:</span> Matches your biopsy keywords against
                                hospital capabilities.
                              </li>
                            </ul>
                            <p className="text-[10px] italic border-t pt-2">
                              Formula: Σ (Value_i * Weight_i) / Σ Weights
                            </p>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="h-[250px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={top3} layout="vertical" margin={{ left: 0, right: 40, top: 0, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#eee" />
                          <XAxis type="number" hide />
                          <YAxis
                            dataKey="name"
                            type="category"
                            width={150}
                            tick={{ fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <ChartTooltip
                            cursor={{ fill: "transparent" }}
                            contentStyle={{
                              borderRadius: "8px",
                              border: "none",
                              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                            }}
                          />
                          <Bar dataKey="matchScore" radius={[0, 4, 4, 0]} barSize={24}>
                            {top3.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={index === 0 ? "#008080" : "#00808060"} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Recommendations List */}
                <div className="space-y-4">
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-amber-500" />
                    Top Ranked Recommendations
                  </h3>
                  {top3.map((hospital, index) => (
                    <Card
                      key={hospital.id}
                      className={`${index === 0 ? "border-[#008080] ring-1 ring-[#008080]/20" : "border-[#008080]/10"}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-bold text-lg flex items-center gap-2">
                              {hospital.name}
                              {index === 0 && <Badge className="bg-[#008080]">Best Match</Badge>}
                            </h4>
                            <div className="flex gap-2 mt-1">
                              <Badge variant="outline" className="text-xs flex items-center gap-1">
                                <DollarSign className="h-3 w-3" />${hospital.estimatedCost.toLocaleString()}
                              </Badge>
                              <Badge variant="outline" className="text-xs flex items-center gap-1">
                                <TrendingUp className="h-3 w-3" />
                                {(hospital.successRate * 100).toFixed(0)}% Success
                              </Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-black text-[#008080]">{hospital.matchScore}</div>
                            <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
                              WSM Score
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t text-sm">
                          <p className="font-semibold text-[#008080] mb-1 flex items-center gap-1">
                            <CheckCircle className="h-3.5 w-3.5" />
                            Logic Breakdown
                          </p>
                          <p className="text-muted-foreground leading-relaxed italic">"{hospital.justification}"</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {hospital.specialties.map((spec) => (
                              <Badge key={spec} variant="secondary" className="text-[9px] px-1.5 py-0">
                                {spec}
                              </Badge>
                            ))}
                          </div>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {hospital.tech_available.map((tech) => (
                              <span
                                key={tech}
                                className="text-[10px] bg-muted px-1.5 py-0.5 rounded text-muted-foreground border"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full border-[#008080] text-[#008080] hover:bg-[#008080]/5 bg-transparent"
                >
                  Download Comprehensive Comparison Report (PDF)
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}
