'use client'

import { Suspense, useCallback, useEffect, useId, useState } from 'react'
// next-intl has no useSearchParams of its own; the App Router hook is the one.
import { useSearchParams } from 'next/navigation'
// Same hook the existing contact components use (ContactHero / ContactMethods).
import { useTranslations } from 'next-intl'
// Locale-aware Link: /ar/… and /es/… keep their prefix (a bare "/legal/privacy/"
// would always land on the English page).
import { Link } from '@/i18n/navigation'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const PROJECT_TYPES = ['Saas', 'Web3', 'Mvp', 'Ai', 'It', 'Other'] as const
const BUDGETS = ['5k', '5k15k', '15k50k', '50k', 'Unsure'] as const
const TIMELINES = ['Asap', '1m', '3m', '6m', 'Flexible'] as const

type ProjectType = (typeof PROJECT_TYPES)[number]

/**
 * `?package=` slug (each store card's "Request a quote" links with one, see
 * PackageQuote) → the Project Type it pre-selects.
 */
const PACKAGE_TO_TYPE: Record<string, ProjectType> = {
  'mvp-sprint': 'Mvp',
  'dapp-launch-kit': 'Web3',
  'smart-contract-review': 'Web3',
  'build-ai-agent': 'Ai',
  // No store card links with this one yet; kept for a future SaaS package.
  'saas-product': 'Saas',
}

/** Own keys only: `?package=constructor` must not resolve through the prototype. */
function typeForPackage(slug: string | null): ProjectType | '' {
  return slug && Object.prototype.hasOwnProperty.call(PACKAGE_TO_TYPE, slug)
    ? (PACKAGE_TO_TYPE[slug] ?? '')
    : ''
}

/** Narrows a submitted option value to its list, so t() never gets a made-up key. */
function isOneOf<T extends string>(list: readonly T[], value: string): value is T {
  return (list as readonly string[]).includes(value)
}

/**
 * Reports `?package=`. Kept apart behind <Suspense>: in a static export,
 * useSearchParams() opts its nearest Suspense boundary out of prerendering, and
 * isolated here that boundary renders nothing, so the form stays in the HTML.
 */
function PackageParam({ onChange }: { onChange: (slug: string | null) => void }) {
  const slug = useSearchParams().get('package')
  useEffect(() => {
    onChange(slug)
  }, [slug, onChange])
  return null
}

// Web3Forms endpoint — static-export friendly (client-side POST, no server runtime needed).
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

const inputClass =
  'w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground ' +
  'placeholder:text-fg-faint outline-none transition-colors duration-200 ' +
  'hover:border-border-strong focus:border-accent focus:bg-background ' +
  'aria-[invalid=true]:border-error'

const labelClass =
  'mb-2 block font-mono text-[11px] uppercase tracking-widest text-fg-subtle rtl:font-arabic rtl:text-xs rtl:normal-case rtl:tracking-normal'

export function ContactForm() {
  const t = useTranslations('contact.form')
  const uid = useId()
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  // The store card the visitor came from (raw `?package=` slug, sent as
  // package_source) and the Project Type select, pre-set from that card.
  const [packageSource, setPackageSource] = useState<string | null>(null)
  const [selectedType, setSelectedType] = useState<ProjectType | ''>('')

  const onPackageParam = useCallback((slug: string | null) => {
    const source = slug?.trim().slice(0, 100) || null
    setPackageSource(source)
    const preset = typeForPackage(source)
    if (preset) setSelectedType(preset)
  }, [])

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return

    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const company = String(data.get('company') ?? '').trim()
    const projectType = String(data.get('projectType') ?? '')
    const budget = String(data.get('budget') ?? '')
    const timeline = String(data.get('timeline') ?? '')
    const message = String(data.get('message') ?? '').trim()
    const botcheck = String(data.get('botcheck') ?? '') // Web3Forms honeypot
    const locale = document.documentElement.lang || 'en'

    const next: Record<string, string> = {}
    if (name.length < 2) next.name = t('errorName')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = t('errorEmail')
    if (!isOneOf(PROJECT_TYPES, projectType)) next.projectType = t('errorProjectType')
    if (message.length < 10) next.message = t('errorMessageField')
    setErrors(next)
    if (Object.keys(next).length > 0) {
      // Keys go in on-screen order, so this focuses the topmost invalid field.
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus()
      return
    }

    // The email shows each choice as the visitor saw it ("$5k – $15k"), not its
    // option key ("5k15k"); the keys travel alongside in the *_slug fields.
    const projectTypeLabel = isOneOf(PROJECT_TYPES, projectType)
      ? t(`projectType${projectType}`)
      : ''
    const budgetLabel = isOneOf(BUDGETS, budget) ? t(`budget${budget}`) : ''
    const timelineLabel = isOneOf(TIMELINES, timeline) ? t(`timeline${timeline}`) : ''

    if (!WEB3FORMS_ACCESS_KEY) {
      console.error('NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is not configured')
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: 'Ovamarcom website',
          subject: company
            ? `New project inquiry — ${name} (${company})`
            : `New project inquiry — ${name}`,
          replyto: email,
          name,
          email,
          company: company || '—',
          project_type: projectTypeLabel || '—',
          budget: budgetLabel || '—',
          timeline: timelineLabel || '—',
          message,
          // Store card the visitor clicked through from; — for a direct visit.
          package_source: packageSource || '—',
          language: locale,
          sent_from: 'ovamarcom.tech/contact',
          // Raw option keys, for internal tracking.
          project_type_slug: projectType,
          budget_slug: budget,
          timeline_slug: timeline,
          botcheck,
        }),
      })
      const result = await response.json().catch(() => ({ success: false }))
      if (!response.ok || !result.success) throw new Error(String(response.status))
      setStatus('sent')
      // "Send another" starts from the page's initial state: empty fields, and
      // Project Type pre-set again if the visitor came from a store card.
      setSelectedType(typeForPackage(packageSource))
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-border bg-bg-elevated/40 p-6 sm:p-8"
      >
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <h3 className="mt-4 text-xl font-semibold">{t('successTitle')}</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-fg-muted">{t('successMessage')}</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-5 inline-flex h-10 items-center rounded-lg border border-border px-5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          {t('sendAnother')}
        </button>
      </div>
    )
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="rounded-2xl border border-border bg-bg-elevated/40 p-6 sm:p-8"
    >
      <Suspense fallback={null}>
        <PackageParam onChange={onPackageParam} />
      </Suspense>
      <h2 id="contact-form-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">
        {t('heading')}
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-fg-muted">{t('intro')}</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={labelClass}>
            {t('nameLabel')}
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder={t('namePlaceholder')}
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
            className={inputClass}
          />
          {errors.name && (
            <p id={`${uid}-name-error`} className="mt-2 text-xs text-error">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-email`} className={labelClass}>
            {t('emailLabel')}
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={t('emailPlaceholder')}
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-error` : undefined}
            className={inputClass}
          />
          {errors.email && (
            <p id={`${uid}-email-error`} className="mt-2 text-xs text-error">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-company`} className={labelClass}>
            {t('companyLabel')}
          </label>
          <input
            id={`${uid}-company`}
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={t('companyPlaceholder')}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`${uid}-type`} className={labelClass}>
            {t('projectTypeLabel')}
          </label>
          <select
            id={`${uid}-type`}
            name="projectType"
            value={selectedType}
            onChange={(event) => {
              const value = event.target.value
              setSelectedType(isOneOf(PROJECT_TYPES, value) ? value : '')
            }}
            aria-required="true"
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={errors.projectType ? `${uid}-type-error` : undefined}
            className={inputClass}
          >
            <option value="">{t('selectPlaceholder')}</option>
            {PROJECT_TYPES.map((key) => (
              <option key={key} value={key}>
                {t(`projectType${key}`)}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p id={`${uid}-type-error`} className="mt-2 text-xs text-error">
              {errors.projectType}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-budget`} className={labelClass}>
            {t('budgetLabel')}
          </label>
          <select id={`${uid}-budget`} name="budget" defaultValue="" className={inputClass}>
            <option value="">{t('selectPlaceholder')}</option>
            {BUDGETS.map((key) => (
              <option key={key} value={key}>
                {t(`budget${key}`)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${uid}-timeline`} className={labelClass}>
            {t('timelineLabel')}
          </label>
          <select id={`${uid}-timeline`} name="timeline" defaultValue="" className={inputClass}>
            <option value="">{t('selectPlaceholder')}</option>
            {TIMELINES.map((key) => (
              <option key={key} value={key}>
                {t(`timeline${key}`)}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-message`} className={labelClass}>
            {t('messageLabel')}
          </label>
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={5}
            placeholder={t('messagePlaceholder')}
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${uid}-message-error` : undefined}
            className={`${inputClass} min-h-[150px] resize-y`}
          />
          {errors.message && (
            <p id={`${uid}-message-error`} className="mt-2 text-xs text-error">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      {/* Web3Forms honeypot — real humans leave this empty, bots fill it */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${uid}-botcheck`}>Website</label>
        <input
          id={`${uid}-botcheck`}
          name="botcheck"
          type="checkbox"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-fg-faint">
          {t('privacyNote')}{' '}
          <Link
            href="/legal/privacy"
            className="text-fg-subtle underline underline-offset-2 transition-colors hover:text-accent"
          >
            {t('privacyLink')}
          </Link>
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-lg bg-accent px-8 font-semibold text-accent-fg transition-colors duration-fast hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-60"
        >
          {status === 'sending' ? t('sendingLabel') : t('submitLabel')}
        </button>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-4 text-sm text-error">
          {t('errorMessage')}{' '}
          <a href="mailto:contact@ovamarcom.tech" className="underline underline-offset-2">
            contact@ovamarcom.tech
          </a>
        </p>
      )}
    </form>
  )
}
