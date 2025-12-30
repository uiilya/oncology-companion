-- Create vitals_readings table for logging patient vitals
CREATE TABLE IF NOT EXISTS vitals_readings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  temperature DECIMAL(4, 1) NOT NULL,
  systolic INTEGER NOT NULL,
  diastolic INTEGER NOT NULL,
  heart_rate INTEGER NOT NULL,
  oxygen_saturation INTEGER NOT NULL,
  status_color TEXT NOT NULL CHECK (status_color IN ('GREEN', 'YELLOW', 'RED')),
  messages TEXT[] NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Allow public access for MVP (no auth required)
ALTER TABLE vitals_readings ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert readings (MVP - no auth)
CREATE POLICY "Allow public insert" ON vitals_readings 
  FOR INSERT WITH CHECK (true);

-- Allow anyone to read readings (MVP - no auth)
CREATE POLICY "Allow public select" ON vitals_readings 
  FOR SELECT USING (true);
