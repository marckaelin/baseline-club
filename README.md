# Baseline

Baseline is the operating system for club competition.

## Vision
A mobile-first platform for private clubs to run tournaments, leagues, and member competitions.

## MVP
- Tournament wizard
- Team registration
- Schedule generation
- Mobile score submission
- Opponent confirmation
- Live standings
- Weekly recap

This repository will contain Baseline v2 built from the ground up using Next.js, TypeScript, Tailwind CSS, shadcn/ui, Supabase, GitHub, and Vercel.

## Milestone 1 Foundation

The initial application foundation includes a Next.js 15 App Router project, React 19, TypeScript, Tailwind CSS v4, shadcn/ui-style source components, mobile-first navigation, baseline app routes, Supabase-ready helpers, and a health endpoint.

## Local setup

1. Install dependencies with npm.
2. Copy `.env.example` to `.env.local`.
3. Add Supabase values when a project is available.
4. Run the development server.

## Supabase notes

The Supabase browser and server clients are created lazily. This keeps builds safe before credentials exist and avoids initializing SDK clients at module scope.

Replace `src/lib/supabase/types.ts` with generated types after the first schema is created.
