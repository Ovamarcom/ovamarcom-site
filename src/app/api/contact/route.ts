import { NextResponse, type NextRequest } from 'next/server'
import { contactSchema } from '@/components/forms/contactSchema'
import { env } from '@/lib/env'
import { rateLimit } from '@/lib/rate-limit'
import { logger } from '@/lib/logger'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function clientIdentifier(req: NextRequest): string {
  return (
    req.headers.get('cf-connecting-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'
  )
}

/**
 * Contact endpoint — hardened.
 *
 * Layers (Poka-Yoke, defence in depth):
 *   1. Zod schema validation — invalid shapes never reach business logic.
 *   2. Honeypot — bots filling `website` get a 200 to waste their time.
 *   3. Rate limit — 3/hour per identifier, backed by Upstash/Redis in prod.
 *   4. env.ts guarantees RESEND_API_KEY exists in production.
 *   5. try/catch around the Resend send — failures return 502, never fake success.
 *   6. Structured logging — every outcome is observable.
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
  let json: unknown
  try {
    json = await req.json()
  } catch {
    return NextResponse.json({ success: false, error: 'invalid_json' }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(json)
  if (!parsed.success) {
    logger.warn('contact.schema_invalid', { issues: parsed.error.flatten().fieldErrors })
    return NextResponse.json({ success: false, error: 'invalid_request' }, { status: 400 })
  }

  const data = parsed.data

  // Honeypot — return success quietly so the bot moves on.
  if (data.website && data.website.length > 0) {
    logger.info('contact.honeypot_triggered', { ip: clientIdentifier(req) })
    return NextResponse.json({ success: true }, { status: 200 })
  }

  const ip = clientIdentifier(req)
  const verdict = await rateLimit(ip)
  const baseHeaders = {
    'X-RateLimit-Limit': String(verdict.limit),
    'X-RateLimit-Remaining': String(verdict.remaining),
    'X-RateLimit-Reset': String(Math.floor(verdict.reset / 1000)),
  }
  if (!verdict.allowed) {
    logger.warn('contact.rate_limited', { ip, reset: verdict.reset })
    return NextResponse.json(
      { success: false, error: 'rate_limited' },
      { status: 429, headers: baseHeaders },
    )
  }

  const resendKey = env.RESEND_API_KEY
  const toEmail = env.CONTACT_EMAIL_TO

  if (!resendKey || !toEmail) {
    // Dev/local fallback. In production env validation guarantees these.
    if (env.NODE_ENV === 'production') {
      logger.error('contact.misconfigured', { hasKey: Boolean(resendKey), hasTo: Boolean(toEmail) })
      return NextResponse.json(
        { success: false, error: 'service_unavailable' },
        { status: 503, headers: baseHeaders },
      )
    }
    logger.info('contact.dev_submission', {
      name: data.name,
      email: data.email,
      projectType: data.projectType,
    })
    return NextResponse.json({ success: true }, { status: 200, headers: baseHeaders })
  }

  try {
    const { Resend } = await import('resend')
    const resend = new Resend(resendKey)
    const result = await resend.emails.send({
      from: env.CONTACT_EMAIL_FROM,
      to: toEmail,
      replyTo: data.email,
      subject: `[Ovamarcom] New project inquiry from ${data.name}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Company: ${data.company ?? 'N/A'}`,
        `Project type: ${data.projectType}`,
        `Budget: ${data.budget}`,
        `Timeline: ${data.timeline}`,
        '',
        'Message:',
        data.message,
      ].join('\n'),
    })

    if (result.error) {
      logger.error('contact.resend_error', { resendError: result.error })
      return NextResponse.json(
        { success: false, error: 'send_failed' },
        { status: 502, headers: baseHeaders },
      )
    }

    logger.info('contact.delivered', {
      ip,
      projectType: data.projectType,
      resendId: result.data?.id,
    })
    return NextResponse.json({ success: true }, { status: 200, headers: baseHeaders })
  } catch (err) {
    logger.error('contact.unexpected', {}, err)
    return NextResponse.json(
      { success: false, error: 'internal_error' },
      { status: 500, headers: baseHeaders },
    )
  }
}
