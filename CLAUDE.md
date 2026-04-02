# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## About

Communes is an AI-integrated application for creating and managing DAOs (called Communes) on Solana. This is the fullstack application repo — frontend components were migrated from a separate design prototype (`commune-prototype`).

Product context lives in `docs/`: `product-vision.md`, `product-strategy.md`, `mvp-definition.md`, `commune-build-plan.md`.

## Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run lint     # ESLint
npx prisma migrate dev   # Run DB migrations
npx prisma generate      # Regenerate Prisma client (after schema changes)
npx tsx scripts/test-governance.ts  # E2E governance test on devnet
```

Add shadcn components with: `bunx --bun shadcn@latest add <component>`

## Tech Stack

- **Next.js 16** (App Router) — APIs may differ from training data. Read `node_modules/next/dist/docs/` before using unfamiliar Next.js APIs.
- **React 19**, TypeScript, Tailwind CSS 4 (OKLch color space CSS variables)
- **shadcn/ui** (base-nova style, @base-ui/react primitives), Lucide icons
- **Neon** (serverless Postgres) + **Prisma v7** ORM (uses `PrismaNeonHttp` adapter)
- **Solana** (`@solana/web3.js` v1.x, `@solana/spl-governance`, `@solana/spl-token`)
- **Font:** Sora (loaded via `next/font/google`, applied as `--font-sora`)

## Architecture

**Routes:**
- `/` — Design space index linking to prototype pages
- `/commune-setup` — AI-guided onboarding flow (chat + scratchpad side-by-side)
- `/new-commune` — Commune creation page
- `/ai-first-interface` — Main commune dashboard with AI chat sidebar, tabbed panels (Dashboard, Treasury, Tokens, Members, Proposals, Votes), and activity notifications

**API Routes:**
- `POST /api/community/create` — Cache new community after on-chain Realm creation
- `GET/PATCH /api/community/[id]` — Read/update community
- `POST /api/proposals/create` — Cache new proposal after on-chain creation
- `GET/PATCH /api/proposals/[id]` — Read/update proposal
- `POST /api/proposals/[id]/vote` — Record cached vote tallies

**Layout pattern:** The main interface (`/ai-first-interface`) uses a two-column layout: an AI chat sidebar on the left and content panels on the right, with tab navigation across the top. State is managed with React `useState` at the page level.

**Solana integration layer** (`src/lib/solana/`):
- `connection.ts` — RPC connection with `NEXT_PUBLIC_SOLANA_CLUSTER` env toggle (mainnet-beta/devnet)
- `realm.ts` — Realm creation, governance configuration, `getProgramVersion()` (hardcoded to v3)
- `proposals.ts` — Proposal creation with executable instruction support
- `voting.ts` — Token deposit/withdrawal, vote casting
- `treasury.ts` — Treasury PDA balance queries, transfer instruction building

**Database** (`src/lib/db/prisma.ts`): Prisma v7 with `PrismaNeonHttp` adapter. Generated client at `src/generated/prisma/` (gitignored, regenerate with `npx prisma generate`).

**Component organization:**
- `src/components/ui/` — shadcn/ui generated components. Do not edit directly.
- `src/components/` — Custom components (panels, chat, navigation). Each panel corresponds to a dashboard tab.
- `src/lib/utils.ts` — `cn()` utility (clsx + tailwind-merge)

## Known Issues

- **SPL Governance SDK version detection is broken**: The SDK's `getGovernanceProgramVersion()` misdetects the on-chain program (v3.1.2) as v1. We hardcode v3 via `getProgramVersion()` in `realm.ts`. All lib modules use this instead of the SDK's auto-detection.
- **`baseVotingTime` minimum is 3600 seconds** (1 hour) — enforced by the on-chain program.

## Design Integration

The frontend UI comes from a separate prototype repo (`commune-prototype`) maintained by a design engineer. When the prototype is updated, visual/styling changes are diffed and merged into this repo while preserving backend wiring.

## Conceptual Framework

This is an AI-first application — whatever users can do manually should also be achievable through the AI chat. The chat sidebar is a core UI element, not an add-on.

## Conventions

- Import aliases: `@/components`, `@/lib`, `@/hooks`
- Theme uses CSS variables defined in `globals.css` with light/dark mode support (`.dark` class variant)
- Colors use semantic tokens (`--foreground`, `--background`, `--primary`, etc.) — use these instead of raw color values
- Tracking is tight: most text uses `tracking-[-0.05em]`
- Mainnet-first: build for Solana mainnet, keep devnet toggle for testing
- API routes are cache layers — frontend handles Solana tx signing, APIs store results for fast reads
