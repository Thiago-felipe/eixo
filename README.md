# Eixo

**A personal life operating system** — one place to track sleep, exercise, nutrition, work/life balance, habits, weekly reflection, and the side-quests (portfolio, job search) that are easy to drop when work gets busy.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8)

> Built for personal use as a single-user app — no sign-up flow, no multi-tenant complexity. Just a fast, installable dashboard that lives on a phone's home screen and gets used daily.

## Why this exists

Juggling a full-time tech lead role with sleep, training, relationships, studying, and an active job search means a lot of plates spinning at once. Generic habit trackers and note apps didn't fit the shape of the problem, so this is a purpose-built tool: quick enough to log from a phone between meetings, structured enough to surface trends (like work hours quietly eating into everything else) over a week instead of a single day.

## Features

- **Daily quick-log** — one-tap dialogs for sleep, exercise, nutrition, and work vs. personal hours, upserted against a single row per day
- **Weekly trend chart** — sleep and work/personal hours plotted over the last 7 days (Recharts)
- **Weekly review ritual** — wins, challenges, and intentions for the week ahead, with a browsable history
- **Habits with streaks** — daily/weekly habits, streaks computed on read (not stored, so they never go stale)
- **Task board** — a lightweight kanban for portfolio work and the job search, filterable by life area
- **Installable PWA** — manifest, icons, and a cache-first service worker so it behaves like a native app on a phone home screen

## Tech stack & key decisions

| Concern | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router) | Server Components for reads, Server Actions for writes — no hand-rolled API layer for CRUD |
| Database | PostgreSQL via Prisma 7 | Prisma 7 requires an explicit driver adapter (`@prisma/adapter-pg`) rather than an implicit connection |
| Auth | Signed cookie session (`jose`), checked in `proxy.ts` | Single user, so a full auth provider (NextAuth/Clerk) would solve a multi-tenant problem that doesn't exist here — a passcode compared in constant time (`crypto.timingSafeEqual`) is enough |
| Styling | Tailwind CSS v4 + shadcn/ui (Base UI primitives) | Components are copied into the repo, not pulled in as an opaque dependency |
| Charts | Recharts | Small, composable API — no need for anything heavier at this scale |
| PWA | Hand-written manifest + service worker | The app is always-online; a full offline-first toolchain (`next-pwa`) would add build complexity for no real benefit |

One deliberate correctness detail: all dates are stored as UTC-midnight "date-only" values and *explicitly* formatted with `timeZone: "UTC"` on display — otherwise a server running behind UTC (as most hosting does) silently shows the wrong calendar day to users west of Greenwich.

## Getting started

### Prerequisites

- Node.js 20+
- Docker (for a local Postgres instance) — or any reachable Postgres connection string

### Setup

```bash
git clone https://github.com/Thiago-felipe/eixo.git
cd eixo
npm install

# Start a local Postgres instance
docker run -d --name eixo-postgres \
  -e POSTGRES_USER=eixo -e POSTGRES_PASSWORD=eixo_dev_pw -e POSTGRES_DB=eixo \
  -p 5433:5432 postgres:16-alpine

# Configure environment variables
cp .env.example .env
# then edit .env: set AUTH_PASSCODE and SESSION_SECRET to your own values

npx prisma migrate dev
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and log in with the passcode from `.env`.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | Lint the codebase |
| `npx prisma studio` | Browse the database visually |

## Project structure

```
app/
  login/              passcode login (public)
  (app)/              authenticated route group
    page.tsx          dashboard — quick-log + weekly chart
    log/              detailed daily log
    habits/           habit checklist + streaks
    tasks/            kanban board
    review/           weekly review ritual
  api/auth/           login/logout routes
proxy.ts              auth gate (Next.js proxy/middleware)
lib/                  prisma client, auth helpers, date utilities, streak calc
components/           shared UI (shadcn/ui + app-specific)
prisma/schema.prisma  data model
```

## Roadmap

- Deploy to Vercel + Neon for phone/desktop sync
- Area-level analytics on the weekly review
- Optional drag-and-drop on the task board

## Author

**Thiago Felipe** — Tech Lead
