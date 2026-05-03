'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { Container } from '@/components/layout/Container'
import { BrushDivider } from '@/components/brand/BrushDivider'

export function FinalCTA() {
  const t = useTranslations('home.cta')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="cta" ref={ref} className="relative py-32 text-center">
      <BrushDivider className="mb-16" />

      <Container>
        <motion.div
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : fadeUp}
          transition={defaultTransition}
        >
          <h2 className="mb-6 text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {t('heading')}
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-lg text-fg-muted">{t('subhead')}</p>

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center rounded-lg bg-accent px-8 font-semibold text-accent-fg transition-colors duration-fast hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {t('primaryCta')}
            </Link>
            <Link
              href="/store"
              className="inline-flex h-12 items-center rounded-lg border border-border px-8 font-medium text-foreground transition-colors duration-fast hover:bg-bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {t('secondaryCta')}
            </Link>
          </div>
        </motion.div>
      </Container>

      {/* Decorative background gradient */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 50% 100%, rgba(215,70,40,0.08) 0%, transparent 70%)',
        }}
      />
    </section>
  )
}
