# OVAMARCOM-WEB — STATE FILE

> Auto-maintained by Claude Code. Last updated: 2026-05-04T20:00:00Z

## Current health

- Dev server: PID 89208 · port 3000 · running clean
- CSS: 66,528 bytes — Tailwind compiling ✅
- Last commit: 82ac9ff — chore(quality): autonomous 3-tier production readiness pass
- Open issues: 0 blockers
- Flagged items:
  1. Two real client testimonials contain "seamless" / "innovative solutions" — user decides
  2. Per-service CTAs all say "Talk to us" — variation would strengthen conversion

## Recent decisions

- 2026-05-04 Manifest activated — Maximum Control mode
- 2026-05-04 Phase B committed (0d7cc2d) — 6 services, 3 categories, 6 visual signatures
- 2026-05-04 3-tier quality pass (82ac9ff) — dead code cleared, footer copyright fixed, closing CTA bridged to Store
- 2026-05-04 Tailwind CSS fix — production server was holding port 3000, causing unstyled render

## In progress

- Idle — awaiting Phase C spec

## Next up

- Phase C: Store page (3 packages + FAQ)
- Phase C: About page (team, mission, clients, stats)
- Phase C: Contact page (working form via Resend)
- Phase D: Deploy → Vercel + ovamarcom.tech domain

## Known gotchas

- pnpm IS installed (project uses it), but manifest says npm — both work; prefer pnpm
- Node v20.18.1 must be set: export PATH="/tmp/node-v20.18.1-darwin-arm64/bin:$PATH"
- localePrefix: 'as-needed' — EN routes at / (no prefix), /es and /ar prefixed
- Production server (next start) must NEVER be left running — it blocks dev server on port 3000
- .next cache MUST be cleared after: major refactors, dependency changes, config changes
- All 3 i18n locale files must be updated in sync — use parity check after every content change
- Logical Tailwind only: ms-_ me-_ ps-_ pe-_ text-start text-end (no left/right)
- ServicesClosingCTA bridges to /contact AND /store (added in 82ac9ff)
