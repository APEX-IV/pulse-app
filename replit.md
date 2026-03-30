# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the PULSE – Health Tech Solution mobile app (Expo/React Native) and a shared Express API server.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Mobile**: Expo (React Native) with Expo Router

## Artifacts

### `artifacts/pulse` — PULSE – Health Tech Solution (Expo Mobile App)

Ethiopian healthcare super-app built in TypeScript with Expo/React Native.

**Features:**
- Glowing animated intro screen (no login required)
- Dashboard with specialist categories and search
- "Find Nearby" GPS button for locating healthcare providers
- Healthcare specialist categories: All Specialists, General Physician, Dentist, Gynecologist, Pediatrician, Surgeon, Mental Health, Pharmacist, Nurses & Homecare
- Doctor profiles with ratings, experience, certifications
- Floating ambulance emergency button (FREE, direct calling)
- Healthcare Providers tab: Hospitals, Clinics, Pharmacies
- EDD Calculator (Naegele's Rule, Ultrasound, IVF methods)
- Multi-language support: English, Amharic, Afaan Oromo, Tigrinya, Somali
- Dark/Light mode toggle
- Appointment booking with Terms & Conditions + Telebirr payment flow
- Auth system (phone + password, Patient/Doctor roles, optional login)
- Notifications screen
- Design system: Primary #202937, Accent #3765AF, glassmorphism cards

**Key files:**
- `app/_layout.tsx` — Root layout with all providers (AppProvider, QueryClient, etc.)
- `app/(tabs)/_layout.tsx` — Tab navigation (Explore, Providers, You)
- `app/(tabs)/explore.tsx` — Main dashboard with search, categories, specialist cards
- `app/(tabs)/providers.tsx` — Hospitals, Clinics, Pharmacies
- `app/(tabs)/you.tsx` — Profile, EDD Calculator link, Language, Dark Mode
- `app/doctor/[id].tsx` — Doctor profile with booking flow
- `app/edd.tsx` — EDD Calculator (Naegele's Rule, Ultrasound, IVF)
- `app/auth.tsx` — Login/Signup screen (phone-based)
- `app/appointments.tsx` — Appointments management
- `context/AppContext.tsx` — Global state (user, language, dark mode, appointments)
- `constants/colors.ts` — PULSE design tokens (light/dark)
- `constants/i18n.ts` — Translations for all 5 languages
- `constants/doctors.ts` — Doctor, hospital, clinic, pharmacy data
- `components/PulseIntro.tsx` — Animated intro screen
- `components/AmbulanceButton.tsx` — Floating emergency ambulance button
- `components/DoctorCard.tsx` — Doctor card (full and compact variants)

### `artifacts/api-server` — Express API Server

- Entry: `src/index.ts`
- Routes: `src/routes/`
- Depends on: `@workspace/db`, `@workspace/api-zod`

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── pulse/              # PULSE mobile app (Expo)
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```
