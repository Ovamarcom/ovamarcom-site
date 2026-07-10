import { describe, it, expect } from 'vitest'
import { contactSchema } from '@/components/forms/contactSchema'

const valid = {
  name: 'Med Amine Brighal',
  email: 'amine@example.com',
  message: 'I would like to discuss a 90-day MVP for a fintech product.',
  projectType: 'web3' as const,
  budget: '10k-25k' as const,
  timeline: '1-3m' as const,
  company: 'OVA',
  website: '',
}

describe('contactSchema', () => {
  it('accepts a complete valid submission', () => {
    const r = contactSchema.safeParse(valid)
    expect(r.success).toBe(true)
  })

  it('rejects short messages', () => {
    const r = contactSchema.safeParse({ ...valid, message: 'hi' })
    expect(r.success).toBe(false)
  })

  it('rejects malformed email', () => {
    const r = contactSchema.safeParse({ ...valid, email: 'not-an-email' })
    expect(r.success).toBe(false)
  })

  it('honeypot field is allowed when empty', () => {
    const r = contactSchema.safeParse({ ...valid, website: '' })
    expect(r.success).toBe(true)
  })
})
