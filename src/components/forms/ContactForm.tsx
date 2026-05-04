'use client' // react-hook-form needs client

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema, type ContactInput } from './contactSchema'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactInput) => {
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = (await res.json()) as { success: boolean; error?: string }
      if (json.success) {
        setStatus('success')
        reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const fieldClass = cn(
    'w-full rounded-lg border border-border bg-bg-elevated px-4 py-2.5 text-sm text-foreground placeholder:text-fg-subtle',
    'focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none',
    'transition-colors duration-fast',
  )

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-border bg-bg-elevated p-8 text-center">
        <p className="text-lg font-semibold text-foreground">Message sent</p>
        <p className="mt-2 text-sm text-fg-muted">We&apos;ll get back to you within 24 hours.</p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm text-accent hover:underline"
        >
          Send another
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      {/* Honeypot — hidden from humans */}
      <input
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        className="absolute -start-[9999px] opacity-0"
        {...register('website')}
      />

      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            {...register('name')}
          />
          {errors.name && (
            <p id="name-error" className="text-xs text-error">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
          />
          {errors.email && (
            <p id="email-error" className="text-xs text-error">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="company">Company</Label>
        <Input id="company" placeholder="Company name (optional)" {...register('company')} />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="projectType">Project type *</Label>
          <select
            id="projectType"
            aria-invalid={!!errors.projectType}
            {...register('projectType')}
            className={fieldClass}
          >
            <option value="">Select type…</option>
            <option value="saas">SaaS product</option>
            <option value="web3">Web3 / Dapp</option>
            <option value="mvp">MVP</option>
            <option value="ai">AI agent</option>
            <option value="it">IT services</option>
            <option value="other">Other</option>
          </select>
          {errors.projectType && <p className="text-xs text-error">{errors.projectType.message}</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="budget">Budget *</Label>
          <select
            id="budget"
            aria-invalid={!!errors.budget}
            {...register('budget')}
            className={fieldClass}
          >
            <option value="">Select budget…</option>
            <option value="<5k">Under $5k</option>
            <option value="5k-15k">$5k – $15k</option>
            <option value="15k-50k">$15k – $50k</option>
            <option value="50k+">$50k+</option>
            <option value="unsure">Not sure yet</option>
          </select>
          {errors.budget && <p className="text-xs text-error">{errors.budget.message}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="timeline">Timeline *</Label>
        <select
          id="timeline"
          aria-invalid={!!errors.timeline}
          {...register('timeline')}
          className={fieldClass}
        >
          <option value="">Select timeline…</option>
          <option value="asap">ASAP</option>
          <option value="1m">Within 1 month</option>
          <option value="3m">1 – 3 months</option>
          <option value="6m">3 – 6 months</option>
          <option value="flexible">Flexible</option>
        </select>
        {errors.timeline && <p className="text-xs text-error">{errors.timeline.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Tell us about your project…"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          {...register('message')}
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-error">
            {errors.message.message}
          </p>
        )}
      </div>

      {status === 'error' && (
        <p className="text-sm text-error">Something went wrong. Please try again.</p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-6 font-medium text-accent-fg transition-colors duration-fast hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50"
      >
        {status === 'loading' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
