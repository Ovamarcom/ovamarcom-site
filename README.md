# Ovamarcom Web

The production site for [ovamarcom.tech](https://ovamarcom.tech).

Next.js 14 (App Router) exported as a fully static site and served from Hostinger shared hosting, with next-intl for three locales (`en`, `es`, `ar`), Tailwind CSS, framer-motion for motion, React Three Fiber for the lazy-loaded scene shell, and shadcn/radix primitives for the UI.

Because the build is a static export (`output: 'export'`), production has no Node runtime:

- no API routes (`src/app/api/contact/route.ts` is kept as `route.ts.bak`),
- no Next middleware (`src/middleware.ts.bak`),
- no image optimizer (`images.unoptimized`),
- security headers are applied by `public/.htaccess`, not by `headers()` in `next.config.mjs`.

## Requirements

- Node 20 (`.nvmrc`)
- pnpm

## Setup

```bash
pnpm install
cp .env.example .env.local
# fill NEXT_PUBLIC_SITE_URL, and NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY for the contact form
pnpm dev
```

## Scripts

| Script           | Description                         |
| ---------------- | ----------------------------------- |
| `pnpm dev`       | Start the development server        |
| `pnpm build`     | Production build (static `out/`)    |
| `pnpm lint`      | ESLint check                        |
| `pnpm typecheck` | TypeScript type check               |
| `pnpm format`    | Prettier format                     |
| `pnpm test`      | Unit tests (Vitest)                 |
| `pnpm test:e2e`  | End-to-end tests (Playwright)       |
| `pnpm size`      | Bundle size check (size-limit)      |
| `pnpm analyze`   | Bundle analyzer                     |
| `npm run deploy` | Build and deploy, gated (DEPLOY.md) |

## Structure

```
src/
├── app/[locale]/      # App Router pages, one tree for all locales
├── components/
│   ├── brand/         # Wordmark, SymbolMark, BrushDivider, Underline
│   ├── layout/        # Header, Footer, Container, LanguageSwitcher, MobileNav
│   ├── cursor/        # Custom cursor (desktop only)
│   ├── command/       # ⌘K command palette
│   ├── motion/        # MotionProvider (reduced-motion context)
│   ├── three/         # R3F SceneShell, lazy-loaded
│   ├── forms/         # ContactForm + contactSchema
│   └── ui/            # shadcn primitives
├── i18n/              # next-intl config, routing and messages (en, es, ar)
├── lib/               # utils, constants, env, motion, seo, analytics
├── hooks/             # useScrolled, useReducedMotion, useMediaQuery
├── data/              # Typed content stubs
├── styles/            # tokens.css (CSS variables)
└── types/             # Shared TypeScript types
public/                # static assets and .htaccess (security headers)
scripts/               # deploy.sh
deploy/                # nginx and server-side configuration
docs/                  # engineering notes and doctrine
```

## Environment variables

| Variable                           | Required             | Description                                                                                                                         |
| ---------------------------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`             | Yes                  | Production origin, e.g. `https://ovamarcom.tech`. Baked in at build time into canonical tags, sitemap, robots and JSON-LD.          |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | For the contact form | Web3Forms key. Public by design: the form posts to `api.web3forms.com` from the browser, since a static export has no server route. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`      | No                   | International format, digits only. Empty hides the WhatsApp card on `/contact` so no dead link ships.                               |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`     | No                   | Analytics domain.                                                                                                                   |

Legacy, Node-only: `RESEND_API_KEY`, `CONTACT_EMAIL_TO`, `CONTACT_EMAIL_FROM`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `REDIS_URL`, `SENTRY_DSN`, `AXIOM_TOKEN`, `AXIOM_DATASET`. They only matter if the app is ever redeployed to a Node host.

## Deploy

`npm run deploy` runs `scripts/deploy.sh`: build, rsync dry-run, a mandatory confirmation gate, the real rsync over SSH, then an HTTP check against the live origin. The dry-run and the preserved server folders (`fox/`, `ovacar/`, which share the same `public_html`) are documented in [DEPLOY.md](DEPLOY.md).

There is no CI/CD auto-deploy. A commit and a deploy are separate, deliberate steps.

## Decisions log

- **Fonts**: Geist Mono loaded as a local font (Next.js 14 does not export it through `next/font/google`).
- **Social icons**: lucide-react v1 dropped the Twitter/GitHub brand icons, so `ExternalLink` / `Code2` are used instead.
- **vitest**: pinned to v2; v4 needs a rolldown native binary that is not available in this environment.
- **Static export**: moving off Vercel removed the API route, the middleware and the image optimizer, and moved the contact form to a browser-side Web3Forms POST.
