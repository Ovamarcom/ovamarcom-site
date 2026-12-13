import { createEnv } from '@t3-oss/env-nextjs'
import { z } from 'zod'

/**
 * Centralised environment access — single source of truth.
 *
 * Poka-Yoke rule: every server route that touches a secret MUST import `env`
 * from here. Reading `process.env.X` directly anywhere else is a bug.
 *
 * In production, missing required values cause boot to fail — this is
 * intentional. A silently mis-configured production server is the worst kind
 * of bug: it succeeds at returning HTTP 200 while doing nothing.
 */

export const env = createEnv({
  server: {
    NODE_ENV: z.enum(['development', 'production', 'test']),

    // Resend — now OPTIONAL in every environment. The static export (Hostinger)
    // has no server runtime, so the Resend-backed /api/contact route was retired
    // (route.ts.bak). The contact form now posts to Web3Forms from the browser
    // (NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY below). Kept in the schema so the API
    // route still type-checks if it is ever restored on a Node host.
    RESEND_API_KEY: z.string().min(1).optional(),
    CONTACT_EMAIL_TO: z.string().email().optional(),
    CONTACT_EMAIL_FROM: z.string().email().default('contact@ovamarcom.tech'),

    // Upstash KV — optional today (in-memory rate limit still works in dev),
    // required once Phase 3 rate-limit lands in prod.
    UPSTASH_REDIS_REST_URL: z.string().url().optional(),
    UPSTASH_REDIS_REST_TOKEN: z.string().min(1).optional(),

    // Hostinger Redis (Phase 8) — overrides Upstash when present.
    REDIS_URL: z.string().url().optional(),

    // Observability
    SENTRY_DSN: z.string().url().optional(),
    AXIOM_TOKEN: z.string().min(1).optional(),
    AXIOM_DATASET: z.string().min(1).optional(),
  },
  client: {
    NEXT_PUBLIC_SITE_URL: z.string().url().default('https://ovamarcom.tech'),
    NEXT_PUBLIC_PLAUSIBLE_DOMAIN: z.string().min(1).optional(),
    // Contact form (Web3Forms). Public by design — inlined into the client
    // bundle. Read directly via process.env in ContactForm; declared here so a
    // typo'd or malformed value fails the build instead of shipping.
    NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY: z.string().min(1).optional(),
    // wa.me needs the full international number, digits only (no "+", spaces,
    // or leading zero). Unset → the WhatsApp card is not rendered.
    NEXT_PUBLIC_WHATSAPP_NUMBER: z
      .string()
      .regex(/^[1-9]\d{7,14}$/, 'Digits only, international format, no "+" (e.g. 447700900123)')
      .optional(),
  },
  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_EMAIL_TO: process.env.CONTACT_EMAIL_TO,
    CONTACT_EMAIL_FROM: process.env.CONTACT_EMAIL_FROM,
    UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN,
    REDIS_URL: process.env.REDIS_URL,
    SENTRY_DSN: process.env.SENTRY_DSN,
    AXIOM_TOKEN: process.env.AXIOM_TOKEN,
    AXIOM_DATASET: process.env.AXIOM_DATASET,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_PLAUSIBLE_DOMAIN: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN,
    NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
    NEXT_PUBLIC_WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  },
  emptyStringAsUndefined: true,
})
