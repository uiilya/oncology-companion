export type VitalsSeverity = "GREEN" | "YELLOW" | "RED"

export interface VitalsCheckResult {
  color: VitalsSeverity
  messages: string[]
}

export interface VitalsInput {
  temperature: number
  heartRate: number
  systolic: number
  diastolic: number
  oxygenSaturation: number
}

export interface VitalsLogEntry extends VitalsInput {
  id: string
  timestamp: Date
  result: VitalsCheckResult
}

export function checkVitals(temp: number, hr: number, sys: number, dia: number, o2: number): VitalsCheckResult {
  let currentSeverity = 0 // Start as Green
  let statusColor: VitalsSeverity = "GREEN"
  const alertMessages: string[] = []

  // --- 1. Temperature Check ---
  if (temp > 38.0) {
    currentSeverity = Math.max(currentSeverity, 2) // Upgrade to Red
    alertMessages.push("CRITICAL: High fever (Sepsis risk). Go to ER.")
  } else if (temp >= 37.5) {
    currentSeverity = Math.max(currentSeverity, 1) // Upgrade to Yellow
    alertMessages.push("WARNING: Mild fever detected. Hydrate and rest.")
  } else if (temp < 35.0) {
    currentSeverity = Math.max(currentSeverity, 2) // Upgrade to Red
    alertMessages.push("CRITICAL: Low body temperature (Hypothermia). Seek medical help.")
  } else if (temp < 36.0) {
    currentSeverity = Math.max(currentSeverity, 1) // Upgrade to Yellow
    alertMessages.push("WARNING: Body temperature is below normal.")
  }

  // --- 2. Oxygen Check ---
  if (o2 < 92) {
    currentSeverity = Math.max(currentSeverity, 2)
    alertMessages.push("CRITICAL: Oxygen level dangerously low (Hypoxia).")
  } else if (o2 <= 94) {
    currentSeverity = Math.max(currentSeverity, 1)
    alertMessages.push("WARNING: Oxygen slightly low. Practice deep breathing.")
  }

  // --- 3. Heart Rate Check ---
  if (hr > 120) {
    currentSeverity = Math.max(currentSeverity, 2)
    alertMessages.push("CRITICAL: Heart rate dangerous (Tachycardia).")
  } else if (hr >= 100) {
    currentSeverity = Math.max(currentSeverity, 1)
    alertMessages.push("WARNING: Heart rate elevated.")
  } else if (hr < 40) {
    currentSeverity = Math.max(currentSeverity, 2)
    alertMessages.push("CRITICAL: Heart rate dangerously low (Severe Bradycardia).")
  } else if (hr < 50) {
    currentSeverity = Math.max(currentSeverity, 1)
    alertMessages.push("WARNING: Heart rate is below normal.")
  }

  // --- 4. Blood Pressure Check ---
  if (sys > 180 || dia > 120) {
    currentSeverity = Math.max(currentSeverity, 2)
    alertMessages.push("CRITICAL: Hypertensive Crisis.")
  } else if (sys > 140 || dia > 90) {
    currentSeverity = Math.max(currentSeverity, 1)
    alertMessages.push("WARNING: Blood pressure high.")
  } else if (sys < 90 || dia < 60) {
    currentSeverity = Math.max(currentSeverity, 2)
    alertMessages.push("CRITICAL: Blood pressure dangerously low (Hypotension).")
  }

  // --- Final Status Determination ---
  if (currentSeverity === 2) {
    statusColor = "RED"
  } else if (currentSeverity === 1) {
    statusColor = "YELLOW"
  } else {
    statusColor = "GREEN"
    alertMessages.push("Vitals are within healthy range.")
  }

  return { color: statusColor, messages: alertMessages }
}
