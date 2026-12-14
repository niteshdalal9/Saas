# Crypto Research & Portfolio Tool

Internal tool for a private team: (A) research hub for airdrop/investment
opportunities with evidence-backed scoring, (B) portfolio/wallet-watchlist
with in-app transaction and price alerts.

Specs live in the repo root: `ARCHITECTURE.md`, `DATA_MODEL.md`,
`IMPLEMENTATION_PLAN.md`. Read them before touching code.

## Stack

React + Vite + TypeScript, Tailwind CSS, Supabase (DB/Auth/Edge Functions),
Vitest for tests. Android packaging (Capacitor) happens in GitHub Actions,
not locally (Termux constraint — see ARCHITECTURE.md §2).

## Quickstart (works in Termux)

```sh
npm install
cp .env.local.example .env.local   # fill in URL + anon key from Supabase
npm run dev
```

Node >= 20 required.

## Tests

```sh
npm test          # single run (what CI runs)
npm run test:watch
```

CI runs on every push and pull_request: install, tests, type-check + build.

## Environment variables

| Variable | Where it comes from |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase dashboard -> Project Settings -> API |
| `VITE_SUPABASE_ANON_KEY` | Same page. Safe client-side; RLS enforces access |

The service-role key must never be committed or shipped client-side.

## Status

- S-01 done: scaffold, Supabase client wiring, CI. No database tables yet —
  schema and RLS start at S-02/S-03 per IMPLEMENTATION_PLAN.md.
