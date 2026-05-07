# Ovamarcom Web

Production-grade website for Ovamarcom — "Best in MENA" tier. Built with Next.js 14 App Router, next-intl, Tailwind CSS, and framer-motion.

## Setup

```bash
pnpm install
cp .env.example .env.local
# Fill NEXT_PUBLIC_SITE_URL, optionally RESEND_API_KEY
pnpm dev
```

## Scripts

| Script           | Description              |
| ---------------- | ------------------------ |
| `pnpm dev`       | Start development server |
| `pnpm build`     | Production build         |
| `pnpm start`     | Start production server  |
| `pnpm lint`      | ESLint check             |
| `pnpm typecheck` | TypeScript type check    |
| `pnpm format`    | Prettier format          |
| `pnpm test`      | Unit tests (Vitest)      |
| `pnpm test:e2e`  | E2E tests (Playwright)   |
| `pnpm size`      | Bundle size check        |
| `pnpm analyze`   | Bundle analyzer          |

## Structure

```
src/
├── app/[locale]/      # Next.js App Router pages
├── components/
│   ├── brand/         # Wordmark, SymbolMark, BrushDivider, Underline
│   ├── layout/        # Header, Footer, Container, LanguageSwitcher, MobileNav
│   ├── cursor/        # Custom cursor (desktop only)
│   ├── command/       # ⌘K Command Palette
│   ├── motion/        # MotionProvider (reduced-motion context)
│   ├── three/         # R3F SceneShell (lazy-loaded, Prompt 2+)
│   ├── forms/         # ContactForm + contactSchema
│   └── ui/            # shadcn primitives
├── i18n/              # next-intl config + messages (en, es, ar)
├── lib/               # utils, constants, env, motion, seo, analytics
├── hooks/             # useScrolled, useReducedMotion, useMediaQuery
├── data/              # Type stubs (content added in Prompt 2+)
├── styles/            # tokens.css (CSS variables)
└── types/             # Shared TypeScript types
```

## Environment Variables

| Variable               | Required | Description                                       |
| ---------------------- | -------- | ------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Yes      | Full URL (`https://ovamarcom.tech`)               |
| `RESEND_API_KEY`       | No       | Email sending from contact form                   |
| `CONTACT_EMAIL_TO`     | No       | Destination email (default: hello@ovamarcom.tech) |

## Post-Launch Setup

Complete these steps after first deploy to Vercel.

### 1. Set environment variables

```bash
# Contact form email delivery
vercel env add RESEND_API_KEY production
# → paste your key from resend.com/api-keys

vercel env add CONTACT_EMAIL_TO production
# → contact@ovamarcom.tech

vercel env add NEXT_PUBLIC_SITE_URL production
# → https://ovamarcom.tech
```

### 2. Upgrade rate limiter (important for multi-instance)

The contact form uses an in-memory rate limiter (`src/app/api/contact/route.ts:4`).
Under Vercel's serverless model each cold-start gets its own Map — the limit is ineffective across instances.

Replace with [Upstash Redis](https://upstash.com) for production reliability:

```bash
pnpm add @upstash/ratelimit @upstash/redis
vercel env add UPSTASH_REDIS_REST_URL production
vercel env add UPSTASH_REDIS_REST_TOKEN production
```

Then update `route.ts` following the TODO comment at line 4.

### 3. Connect domain in Vercel

1. Vercel Dashboard → Project → Settings → Domains → Add `ovamarcom.tech`
2. Add DNS records at your registrar:

| Type  | Name | Value                  |
| ----- | ---- | ---------------------- |
| A     | @    | `76.76.21.21`          |
| CNAME | www  | `cname.vercel-dns.com` |

3. Wait for propagation (~5 min), Vercel auto-provisions TLS.

### 4. Verify after deploy

```bash
curl -I https://ovamarcom.tech          # 200
curl -I https://ovamarcom.tech/ar       # 200, dir=rtl
curl -I https://ovamarcom.tech/api/contact  # 405 (GET not allowed — correct)
```

---

## Decisions Log

- **Fonts**: Geist Mono loaded as local font (not exported by next/font/google in Next.js 14)
- **Social icons**: lucide-react v1 removed Twitter/Github brand icons; replaced with ExternalLink/Code2
- **vitest**: Pinned to v2 (v4 requires rolldown native binary not available in this env)
- **jsdom**: Pinned to v24 (v29 has ESM incompatibility with @exodus/bytes)
- **eslint-plugin-tailwindcss**: Pinned to 3.17.5 (3.18.x has resolution bug in pnpm)
- **shamefully-hoist**: Required for eslint-plugin-tailwindcss to resolve tailwindcss
- **Tailwind classnames-order**: Disabled in ESLint (handled by prettier-plugin-tailwindcss)
- **R3F**: @react-three/fiber@8 + @react-three/drei@9 (React 18 compatible builds)

## Brand

- Primary: `#D74628` (vermilion — pixel-verified). Use sparingly: CTAs, stats, wordmark dot.
- Dark only. No light mode in v1.
- Logical CSS properties throughout: `ms-/me-/ps-/pe-/text-start/text-end`

## i18n

- `en` (default, no prefix) / `/es` / `/ar` (RTL, IBM Plex Sans Arabic)
- All components tested in Arabic before declaring done.
