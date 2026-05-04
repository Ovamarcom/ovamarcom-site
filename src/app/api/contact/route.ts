import { NextRequest, NextResponse } from 'next/server'
import { contactSchema } from '@/components/forms/contactSchema'

// TODO: replace with Upstash for production
const rateLimit = new Map<string, { count: number; resetAt: number }>()

function getRateLimitKey(req: NextRequest): string {
  return req.headers.get('x-forwarded-for') ?? req.headers.get('x-real-ip') ?? 'unknown'
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const limit = rateLimit.get(ip)

  if (!limit || now > limit.resetAt) {
    rateLimit.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 })
    return true
  }

  if (limit.count >= 3) return false

  limit.count++
  return true
}

export async function POST(req: NextRequest) {
  const json: unknown = await req.json()
  const parsed = contactSchema.safeParse(json)

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: 'Invalid request' },
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    )
  }

  const data = parsed.data

  // Honeypot check — return 200 to fool bots
  if (data.website && data.website.length > 0) {
    console.log('[contact] Honeypot triggered')
    return NextResponse.json({ success: true }, { status: 200 })
  }

  const ip = getRateLimitKey(req)
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { success: false, error: 'Too many requests' },
      { status: 429, headers: { 'Content-Type': 'application/json' } },
    )
  }

  const resendKey = process.env.RESEND_API_KEY
  const toEmail = process.env.CONTACT_EMAIL_TO ?? 'hello@ovamarcom.tech'

  if (resendKey) {
    const { Resend } = await import('resend')
    const resend = new Resend(resendKey)
    await resend.emails.send({
      from: 'contact@ovamarcom.tech',
      to: toEmail,
      subject: `[Ovamarcom] New project inquiry from ${data.name}`,
      text: `
Name: ${data.name}
Email: ${data.email}
Company: ${data.company ?? 'N/A'}
Project type: ${data.projectType}
Budget: ${data.budget}
Timeline: ${data.timeline}
Message:
${data.message}
      `.trim(),
    })
  } else {
    console.log('[contact] New submission:', {
      name: data.name,
      email: data.email,
      projectType: data.projectType,
      budget: data.budget,
      timeline: data.timeline,
    })
  }

  return NextResponse.json(
    { success: true },
    { status: 200, headers: { 'Content-Type': 'application/json' } },
  )
}
