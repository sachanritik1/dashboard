# SaaS Dashboard (Shadcn + Next.js)

Pixel‑perfect implementation of a SaaS dashboard based on the provided designs. Built with Next.js App Router, Tailwind v4, shadcn/ui, TanStack Table, Recharts, and Framer Motion.

Live demo: add-your-vercel-url-here

## Features

- Dark & Light themes with system preference and toggle
- Home Dashboard: KPI cards, interactive area chart, revenue by location, top products table, total sales donut, right notifications rail
- Orders List: search, status filter, sorting, pagination, row actions
- Motion and micro‑interactions using Framer Motion and subtle hover/focus states
- Accessible components: keyboard focus, ARIA labels, semantic tables
- Responsive layouts across desktop/tablet/mobile

## Getting Started

1. Install dependencies

```bash
npm i
```

1. Run the dev server

```bash
npm run dev
```

Open <http://localhost:3000> to view. The main dashboard is at `/dashboard` and orders at `/orders`.

## Tech Stack

- Next.js 15 (App Router) + React 19
- Tailwind CSS v4
- shadcn/ui (Radix primitives)
- TanStack Table v8
- Recharts (charts)
- Framer Motion (animations)

## Design Decisions & Notes

- UI library: shadcn/ui was used as requested to ensure high‑quality primitives and theming.
- Charts: Recharts provides performant, accessible charts; gradients and colors match tokens.
- Micro‑interactions: subtle motion on card mount, hover states, focus outlines; no blocking animations.
- Accessibility: tables use semantic roles; buttons/controls have labels and keyboard focus.
- Responsiveness: CSS grid and container queries ensure clean breakpoints; right rail collapses on smaller screens.

## Improvements

- Hook up real data via API layer (React Query) and add skeleton loading states
- Add end‑to‑end tests (Playwright/Cypress) and visual regression testing
- Add column visibility and CSV export to Orders

## Deploy

Deploy easily to Vercel:

```bash
npm run build
npm start
```

Then push to GitHub and import the repo on Vercel. Add the deployed URL back to this README under Live demo.

