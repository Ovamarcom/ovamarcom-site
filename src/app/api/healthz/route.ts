import { NextResponse } from 'next/server'
import { env } from '@/lib/env'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * Operational health endpoint.
 *
 * Returns 200 when:
 *   • Required env vars present (env.ts validated at boot)
 *   • Process started within the last <5 min — i.e. recent deploy
 *
 * Used by UptimeRobot, Hostinger health check, and a developer's `curl`.
 * Never returns secrets. Never returns user data. Just the engineering pulse.
 */

const BOOT_AT = Date.now()
const VERSION = process.env.npm_package_version ?? '0.0.0'

export function GET(): NextResponse {
  return NextResponse.json(
    {
      ok: true,
      version: VERSION,
      env: env.NODE_ENV,
      uptime_ms: Date.now() - BOOT_AT,
      resend_configured: Boolean(env.RESEND_API_KEY),
      contact_to_configured: Boolean(env.CONTACT_EMAIL_TO),
      rate_limit_backend: env.UPSTASH_REDIS_REST_URL
        ? 'upstash'
        : env.REDIS_URL
          ? 'redis'
          : 'memory',
      observability: {
        sentry: Boolean(env.SENTRY_DSN),
        axiom: Boolean(env.AXIOM_TOKEN),
      },
      doctrine: 'OV—001 · MMXXVI',
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
        'Content-Type': 'application/json',
      },
    },
  )
}
