# 🏥 OncoCompanion

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/uiilyas-projects/v0-oncology-medical-tourism-app)
[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js%2015-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)

> Your trusted oncology medical tourism companion for treatment in Malaysia

OncoCompanion is a comprehensive web application designed to support cancer patients traveling abroad for treatment. It provides end-to-end assistance from pre-trip planning through post-treatment monitoring.

## ✨ Features

### 📋 Pre-Trip Planning

- **Medical Dossier** - Centralized storage for all medical records and documents
- **Compare Protocols** - Side-by-side comparison of treatment protocols
- **Consultations** - Schedule and manage virtual consultations

### 🏥 During Treatment

- **Treatment Track** - Real-time monitoring of treatment progress
- **Accommodation** - Find and manage accommodation near treatment facilities
- **Food Radar** - Discover healthy, patient-friendly dining options

### 📊 Post-Treatment

- **Vitals Monitor** - Track vital signs and health metrics with Supabase integration
- **Lab Results** - Access and analyze laboratory test results
- **Caregiver Dashboard** - Tools for caregivers to monitor patient status

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm
- Supabase account

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd oncology-companion
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```

   Get your Supabase credentials from:

   - [Supabase Dashboard](https://supabase.com/dashboard) → Your Project → Settings → API

4. **Set up Supabase database**

   Run the SQL script to create the vitals table:

   ```bash
   # Execute scripts/001_create_vitals_table.sql in your Supabase SQL editor
   ```

5. **Run the development server**

   ```bash
   pnpm dev
   ```

6. **Open the app**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Package Manager**: pnpm

## 📁 Project Structure

```
oncology-companion/
├── app/                    # Next.js app router pages
│   ├── (app)/             # Protected app routes
│   │   ├── accommodation/
│   │   ├── caregiver/
│   │   ├── consultations/
│   │   ├── dossier/
│   │   ├── food/
│   │   ├── labs/
│   │   ├── protocols/
│   │   ├── treatment/
│   │   └── vitals/
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Dashboard page
├── components/            # React components
│   ├── ui/               # Reusable UI components (shadcn)
│   ├── app-sidebar.tsx   # Navigation sidebar
│   └── ...               # Feature components
├── lib/                  # Utilities and configurations
│   ├── supabase/        # Supabase client setup
│   ├── mock-data.ts     # Mock patient data
│   ├── types.ts         # TypeScript type definitions
│   └── utils.ts         # Helper functions
├── scripts/              # Database migration scripts
└── public/              # Static assets
```

## 🎨 UI Components

Built with [shadcn/ui](https://ui.shadcn.com/), featuring:

- Sidebar navigation with grouped sections
- Responsive cards and layouts
- Form inputs with validation
- Progress indicators
- Tooltips and badges
- Theme support (light/dark)

## 📊 Database Schema

### Vitals Table

Stores patient vital signs monitoring data:

- Blood pressure (systolic/diastolic)
- Heart rate
- Temperature
- Oxygen saturation
- Timestamps

See [scripts/001_create_vitals_table.sql](scripts/001_create_vitals_table.sql) for full schema.

## 🔐 Environment Variables

| Variable                        | Description                            | Required |
| ------------------------------- | -------------------------------------- | -------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Your Supabase project URL              | Yes      |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous/public key          | Yes      |
| `SUPABASE_SERVICE_ROLE_KEY`     | Service role key for server operations | Optional |

## 📝 Available Scripts

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
```

## 🚢 Deployment

This project is configured for easy deployment on [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is private and proprietary.
