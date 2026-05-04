'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function StoreClosingCta() {
  const t = useTranslations('store.closingCta')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section
      ref={ref}
      className="rounded-2xl border border-border bg-bg-elevated/40 px-8 py-16 text-center"
    >
      <motion.h2
        className="text-3xl font-semibold tracking-tight md:text-4xl"
        initial={reducedMotion ? false : 'hidden'}
        animate={inView ? 'visible' : 'hidden'}
        variants={reducedMotion ? {} : fadeUp}
        transition={defaultTransition}
      >
        {t('heading')}
      </motion.h2>

      <motion.p
        className="mx-auto mt-4 max-w-md text-lg text-fg-muted"
        initial={reducedMotion ? false : 'hidden'}
        animate={inView ? 'visible' : 'hidden'}
        variants={reducedMotion ? {} : fadeUp}
        transition={{ ...defaultTransition, delay: 0.08 }}
      >
        {t('subhead')}
      </motion.p>

      <motion.div
        className="mt-10 flex flex-wrap justify-center gap-4"
        initial={reducedMotion ? false : 'hidden'}
        animate={inView ? 'visible' : 'hidden'}
        variants={reducedMotion ? {} : fadeUp}
        transition={{ ...defaultTransition, delay: 0.16 }}
      >
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {t('primaryCta')}
          <ArrowRight
            size={15}
            className="transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground/30 hover:bg-bg-elevated"
        >
          {t('secondaryCta')}
        </Link>
      </motion.div>
    </section>
  )
}
