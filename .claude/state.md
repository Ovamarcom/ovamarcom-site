# OVAMARCOM-WEB — STATE FILE

> Auto-maintained by Claude Code. Last updated: 2026-05-04T22:00:00Z

## Current health

- Dev server: PID 94539 · port 3000 · running clean
- CSS: 71,973 bytes — Tailwind compiling ✅
- Last commit: 82c378f — feat(contact): Phase C — Contact page with DirectChannels sidebar
- Open issues: 0 blockers
- Flagged items:
  1. Two real client testimonials contain "seamless" / "innovative solutions" — user decides
  2. Team member bios are placeholder one-liners — user must supply real bios before Phase D

## Recent decisions

- 2026-05-04 Phase C complete — Store, About, Contact all shipped (3 commits)
- 2026-05-04 Self-healing recovery #3 — nuclear wipe + restart after Phase C build cycle
- 2026-05-04 Store: 4 packages with motion visuals, comparison table, FAQ (zero-JS), closing CTA
- 2026-05-04 About: BrushstrokeAvatar pathLength animation, 5-member team, 19 clients, stats, why
- 2026-05-04 Contact: 2-col layout, DirectChannels sidebar, timeline field added to schema

## In progress

- Idle — awaiting Phase D spec or team bio content

## Next up

- Phase D: Deploy → Vercel + ovamarcom.tech domain
  - Set RESEND_API_KEY and CONTACT_EMAIL_TO env vars in Vercel
  - DNS records for domain
  - Production smoke test all routes
- Content: real team bios from Mr. Ghali / team

## Known gotchas

- pnpm IS installed (project uses it), but manifest says npm — both work; prefer pnpm
- Node v20.18.1 must be set: export PATH="/tmp/node-v20.18.1-darwin-arm64/bin:$PATH"
- localePrefix: 'as-needed' — EN routes at / (no prefix), /es and /ar prefixed
- Production server (next start) must NEVER be left running — it blocks dev server on port 3000
- .next cache MUST be cleared after: major refactors, dependency changes, config changes
- All 3 i18n locale files must be updated in sync — 12 top-level keys, 699 lines each
- Logical Tailwind only: ms-_ me-_ ps-_ pe-_ text-start text-end (no left/right)
- contactSchema: projectType now includes ai/it; timeline field is required
- ServicesClosingCTA bridges to /contact AND /store (added in 82ac9ff)

## ⚠️ KNOWN RECURRING ISSUE — "Safari Can't Connect to Server" (3 occurrences)

**Symptom:** localhost:3000 returns connection refused after any build or test cycle

**Root cause pattern:**
`pnpm build` (or `next start` for production test) leaves a `next-server` process holding
port 3000. When you subsequently run `pnpm dev`, Next.js silently fails to bind the port
and appears to start but never actually serves. Safari sees no server.

**Auto-fix command (copy-paste):**

```
pkill -9 -f "next dev"; pkill -9 -f "next start"; pkill -9 -f "next-server"; pkill -9 -f "next/dist/bin/next"; lsof -ti:3000 | xargs kill -9 2>/dev/null; rm -rf .next node_modules/.cache .turbo; export PATH="/tmp/node-v20.18.1-darwin-arm64/bin:$PATH" && pnpm dev
```

**Permanent prevention:**

- NEVER run `pnpm build` + `next start` without killing the production server before switching to dev
- After ANY production build cycle, always run the full kill sequence before `pnpm dev`
- Add this to session start: verify `lsof -ti:3000` returns empty before starting dev
- Do not use `pnpm build` to validate — use `pnpm tsc --noEmit` for type checks during development
