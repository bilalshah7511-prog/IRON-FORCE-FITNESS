# IRON FORCE FITNESS

Premium fitness gym website and membership management platform — a portfolio-ready full-stack SaaS demo built with Next.js 16, React 19, and TypeScript.

![Iron Force Fitness](./public/brand/logo.png)

## Brand Identity

| Token | Value | Usage |
|-------|-------|-------|
| Brand Black | `#050505` | Dark backgrounds, premium surfaces |
| Primary Red | `#E50914` | CTAs, accents, energy |
| Pure White | `#FFFFFF` | Light mode, contrast text |
| Accent Lime | `#A3FF12` | Highlights, success cues |

**Typography**
- Display / Headings: [Bebas Neue](https://fonts.google.com/specimen/Bebas+Neue) — athletic, bold, uppercase
- Body: [DM Sans](https://fonts.google.com/specimen/DM+Sans) — modern, clean, readable

**Logo:** Minimal geometric mark in black / white / red — suitable for web, app icon, and social (`/public/brand/logo.png`).

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS 4 + Shadcn-style UI primitives (Radix)
- **Animation:** Framer Motion
- **Forms:** React Hook Form + Zod
- **Charts:** Recharts
- **State:** Zustand (auth + favorites)
- **Theme:** next-themes (Dark / Light / System)
- **i18n:** next-intl — EN · UR · AR · ES · FR (RTL for UR/AR)
- **Backend:** Mock JSON data + Next.js API routes

## Features

- Full-screen marketing landing page (hero, about, programs, trainers, plans, gallery, FAQ, newsletter)
- Membership plans with compare table + checkout modal
- Workout programs with search, filters, favorites
- Trainer profiles + detail pages
- Member dashboard (progress, BMI, schedule, charts)
- Admin dashboard (analytics, members, payments, programs)
- Auth UI (login / register / forgot password) with mock API
- Dark / light mode + multilingual + RTL
- SEO metadata + Open Graph

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/en`.

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Member | `alex@ironforce.com` | `member123` |
| Admin | `admin@ironforce.com` | `admin123` |

## Project Structure

```
src/
  app/
    [locale]/          # Localized pages
    api/               # Mock REST endpoints
  components/          # UI, layout, home sections
  data/                # JSON datasets
  features/            # Feature modules (extensible)
  hooks/
  i18n/                # next-intl routing + request config
  services/            # Data access layer
  store/               # Zustand stores
  types/
  utils/ + lib/
messages/              # en ur ar es fr
public/brand/          # Logo & icons
```

## API Routes

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/users` | GET/POST | Members list / register |
| `/api/auth/login` | POST | Mock login |
| `/api/auth/register` | POST | Mock register |
| `/api/memberships` | GET | Plans |
| `/api/workouts` | GET | Programs (+ query filters) |
| `/api/trainers` | GET | Trainers |
| `/api/payments` | GET | Payments + admin stats |

## Locales

| Path | Language | Direction |
|------|----------|-----------|
| `/en` | English | LTR |
| `/ur` | Urdu | RTL |
| `/ar` | Arabic | RTL |
| `/es` | Spanish | LTR |
| `/fr` | French | LTR |

## Scripts

```bash
npm run dev      # Development (Turbopack)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

## Portfolio Notes

This project is designed as an Upwork / client portfolio piece demonstrating:

1. Premium branded UI (not a generic template look)
2. Real SaaS information architecture (member + admin)
3. Production patterns: i18n, theming, forms, charts, API layer
4. Clean folder structure suitable for team scaling

## License

Portfolio demo — all rights reserved for personal portfolio use.
