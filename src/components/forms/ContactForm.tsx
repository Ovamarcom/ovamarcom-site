'use client' // react-hook-form needs client

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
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

    // TODO(phase-2): wire up Web3Forms.
    // The Next.js API route (/api/contact) was removed for the static export —
    // static hosting (Hostinger) has no server runtime to receive the POST.
    // Replace the block below with a fetch to https://api.web3forms.com/submit
    // sending `access_key` + the form fields, e.g.:
    //   const res = await fetch('https://api.web3forms.com/submit', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    //     body: JSON.stringify({
    //       access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
    //       ...data,
    //     }),
    //   })
    //   const json = await res.json()
    //   setStatus(json.success ? 'success' : 'error')
    //   if (json.success) reset()
    //
    // --- Original API-route submission (disabled for static export) ---
    // try {
    //   const res = await fetch('/api/contact', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(data),
    //   })
    //   const json = (await res.json()) as { success: boolean; error?: string }
    //   if (json.success) {
    //     setStatus('success')
    //     reset()
    //   } else {
    //     setStatus('error')
    //   }
    // } catch {
    //   setStatus('error')
    // }

    // Placeholder until Web3Forms is wired up: surface an error rather than a
    // fake success so the form never silently drops a real inquiry.
    // (`data`/`reset` are referenced so they survive lint until phase 2 uses them.)
    void data
    void reset
    setStatus('error')
  }

  const fieldClass = cn(
    'w-full rounded-lg border border-border bg-bg-elevated px-4 py-2.5 text-sm text-foreground placeholder:text-fg-subtle',
    'focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none',
    'transition-colors duration-fast',
  )

  if (status === 'success') {
    return (
      <motion.div
        className="flex flex-col items-center rounded-xl border border-accent/20 bg-bg-elevated p-12 text-center"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Animated checkmark */}
        <svg viewBox="0 0 48 48" fill="none" className="mb-6 h-12 w-12" aria-hidden="true">
          {/* Circle */}
          <motion.circle
            cx="24"
            cy="24"
            r="22"
            stroke="#D74628"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
          {/* Check */}
          <motion.path
            d="M 14 24 L 21 31 L 34 17"
            stroke="#D74628"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>

        <motion.p
          className="text-xl font-semibold text-foreground"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          Message sent.
        </motion.p>
        <motion.p
          className="mt-2 text-sm text-fg-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.75 }}
        >
          We&apos;ll reply within one business day.
        </motion.p>
        <motion.button
          onClick={() => setStatus('idle')}
          className="mt-8 font-mono text-xs uppercase tracking-widest text-fg-subtle transition-colors hover:text-accent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.9 }}
        >
          Send another →
        </motion.button>
      </motion.div>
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
        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-6 font-medium text-accent-fg transition-colors duration-fast hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'loading' ? (
          <>
            <svg
              className="h-4 w-4 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
                strokeOpacity="0.25"
              />
              <path
                d="M 12 2 A 10 10 0 0 1 22 12"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            Sending…
          </>
        ) : (
          'Send message'
        )}
      </button>
    </form>
  )
}
