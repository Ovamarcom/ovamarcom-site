'use client'

import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Mail, MessageCircle, ArrowRight, ExternalLink } from 'lucide-react'
import { CONTACT, CHANNELS } from '@/lib/constants'
import { fadeUp, stagger, defaultTransition } from '@/lib/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

// lucide-react ships no brand icons, so the LinkedIn mark is inlined. It fills
// with `currentColor`, so the accent hover on the icon chip still applies.
function LinkedinGlyph({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

// Founder LinkedIn profile — distinct from the company page in CONTACT.linkedin.
const LINKEDIN_PROFILE = 'https://www.linkedin.com/in/abderrahman-ettalhaoui-2a9891238'

// WhatsApp Business number — international format, digits only (validated in
// env.ts). Inlined at build time. While it is unset the WhatsApp card is not
// rendered at all: no placeholder, no teaser badge, no dead link.
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER

// Pre-filled subject so inbound email threads are self-labelling.
const EMAIL_HREF = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Project inquiry — Ovamarcom')}`

type Card = {
  key: 'email' | 'whatsapp' | 'linkedin'
  icon: React.ReactNode
  href: string
  external?: boolean
}

export function ContactMethods() {
  const t = useTranslations('contact')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const container: Variants = reducedMotion ? {} : stagger

  const cards: Card[] = [
    { key: 'email', icon: <Mail size={20} aria-hidden="true" />, href: EMAIL_HREF },
    ...(WHATSAPP_NUMBER
      ? [
          {
            key: 'whatsapp' as const,
            icon: <MessageCircle size={20} aria-hidden="true" />,
            href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t('methods.whatsapp.prefill'))}`,
            external: true,
          },
        ]
      : []),
    { key: 'linkedin', icon: <LinkedinGlyph size={20} />, href: LINKEDIN_PROFILE, external: true },
  ]

  return (
    <section ref={ref} aria-labelledby="contact-methods-heading" className="pb-28 md:pb-36">
      {/* Section intro */}
      <motion.div
        className="max-w-2xl"
        initial={reducedMotion ? false : 'hidden'}
        animate={inView ? 'visible' : 'hidden'}
        variants={reducedMotion ? {} : fadeUp}
        transition={{ ...defaultTransition, delay: 0.05 }}
      >
        <h2
          id="contact-methods-heading"
          className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl"
        >
          {t('methods.heading')}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-fg-muted">{t('methods.sub')}</p>
      </motion.div>

      {/* Cards */}
      <motion.div
        className={cn(
          'mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 md:gap-5',
          // 3 cards fill the row; 2 cards stay at the form's width instead of
          // stretching across (or leaving an empty third column).
          cards.length === 3 ? 'md:grid-cols-3' : 'max-w-3xl',
        )}
        initial={reducedMotion ? false : 'hidden'}
        animate={inView ? 'visible' : 'hidden'}
        variants={container}
      >
        {cards.map((card) => (
          <ContactCard
            key={card.key}
            card={card}
            title={t(`methods.${card.key}.title`)}
            sub={t(`methods.${card.key}.sub`)}
            value={t(`methods.${card.key}.value`)}
            reducedMotion={reducedMotion}
          />
        ))}
      </motion.div>

      {/* Preserved extras — Telegram, community channels, socials */}
      <motion.div
        className="mt-16 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ ...defaultTransition, delay: 0.35 }}
      >
        <p className="font-mono text-xs uppercase tracking-widest text-fg-subtle rtl:font-arabic rtl:text-sm rtl:normal-case rtl:tracking-normal">
          {t('methods.moreLabel')}
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Pill href={CONTACT.telegramCEO} label={t('channels.telegram')} />
          <Pill href={CHANNELS.cryptoNews} label={t('channels.cryptoNews')} />
          <Pill href={CHANNELS.signal} label={t('channels.signal')} />
          <Pill href={CONTACT.twitter} label="X" />
          <Pill href={CONTACT.github} label="GitHub" />
        </div>
      </motion.div>
    </section>
  )
}

function ContactCard({
  card,
  title,
  sub,
  value,
  reducedMotion,
}: {
  card: Card
  title: string
  sub: string
  value: string
  reducedMotion: boolean
}) {
  const { icon, href, external } = card

  return (
    <motion.a
      href={href}
      variants={reducedMotion ? {} : fadeUp}
      transition={defaultTransition}
      whileHover={reducedMotion ? undefined : { scale: 1.02 }}
      whileTap={reducedMotion ? undefined : { scale: 0.99 }}
      className="group relative flex flex-col rounded-2xl border border-border bg-bg-elevated/40 p-6 transition-colors duration-200 hover:border-accent hover:bg-bg-elevated sm:p-7"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background/40 text-fg-muted transition-colors duration-200 group-hover:border-accent/40 group-hover:text-accent">
        {icon}
      </span>

      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <p className="mt-1 text-sm text-fg-muted">{sub}</p>

      <div className="mt-6 flex items-center gap-2 text-sm font-medium text-foreground">
        <span className="truncate">{value}</span>
        <ArrowRight
          size={16}
          className="shrink-0 text-fg-subtle transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent"
          aria-hidden="true"
        />
      </div>
    </motion.a>
  )
}

function Pill({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-accent/40 hover:text-foreground"
    >
      {label}
      <ExternalLink size={10} aria-hidden="true" />
    </a>
  )
}
