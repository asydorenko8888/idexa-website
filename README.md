# Idexa Website

Premium corporate website for Idexa Inc. — Organizational Transformation & Management Consulting.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Copy `.env.example` to `.env.local` and set values as needed:

- `NEXT_PUBLIC_SITE_URL` — canonical site URL
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` / `NEXT_PUBLIC_GTM_ID` — analytics (optional)

## Project structure

```
src/
  app/           # Routes (App Router)
  components/    # Layout, UI, shared, SEO
  content/       # MDX insights (forthcoming)
  data/          # Structured company content
  lib/           # Utilities & SEO helpers
  types/         # Shared TypeScript types
```

## Development approach

Homepage establishes the design language. Remaining pages reuse the same visual system after homepage approval.
