'use client'

import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { TeamCard } from './TeamCard'
import { Eyebrow } from '@/components/brand/Eyebrow'
import { Hairline } from '@/components/brand/Hairline'
import { Link } from '@/i18n/navigation'

/**
 * The Builders — Doctrine rebuild.
 * Doctrine voice: "We are engineers and architects, not consultants."
 * Layout: editorial grid with hiring card as the last cell.
 * Bios: one sentence, ≤14 words, specific (enforced in i18n catalogue).
 */
export function TeamGrid() {
  const t = useTranslations('about.team')
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  const members = [0, 1, 2, 3, 4].map((i) => ({
    name: t(`members.${i}.name`),
    role: t(`members.${i}.role`),
    bio: t(`members.${i}.bio`),
  }))

  return (
    <section aria-labelledby="team-heading" className="relative">
      <div className="flex flex-col gap-s2 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow index="03">{t('eyebrow')}</Eyebrow>
          <h2
            id="team-heading"
            className="mt-s3 font-display font-bold tracking-tightest text-foreground"
            style={{ fontSize: 'clamp(34px, 5vw, 64px)', lineHeight: 1 }}
          >
            {t('heading')}
          </h2>
        </div>
        <p className="text-body max-w-[44ch] text-fg-muted">{t('supporting')}</p>
      </div>

      <Hairline className="mt-s5" />

      <div
        ref={ref}
        className="mt-s5 grid grid-cols-1 gap-x-s4 gap-y-s5 sm:grid-cols-2 md:grid-cols-3"
      >
        {members.map((m, i) => (
          <TeamCard
            key={m.name + i}
            name={m.name}
            role={m.role}
            bio={m.bio}
            index={i}
            inView={inView}
          />
        ))}
        {/* Hiring card — last cell in the grid */}
        <article className="hairline-t flex flex-col justify-between gap-s2 pt-s3">
          <div>
            <p className="font-mono text-eyebrow uppercase text-fg-faint">
              {'// '}
              {t('hiring.eyebrow')}
            </p>
            <p className="text-h6 mt-2 font-display font-bold tracking-tightest text-foreground">
              {t('hiring.title')}
            </p>
            <p className="text-body mt-2 max-w-[36ch] text-fg-muted">{t('hiring.body')}</p>
          </div>
          <Link
            href="/contact"
            data-magnetic="true"
            className="inline-flex w-fit items-center gap-2 rounded-sharp border border-border-strong px-4 py-2 font-mono text-eyebrow uppercase tracking-meta text-foreground transition-colors duration-fast hover:border-flame hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {t('hiring.cta')}
            <span aria-hidden>→</span>
          </Link>
        </article>
      </div>
    </section>
  )
}
