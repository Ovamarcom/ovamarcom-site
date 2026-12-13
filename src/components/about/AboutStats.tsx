'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// Only figures the site itself can back up (disciplines, services, team size).
// Counts that cannot be backed up (e.g. number of clients) were removed.
export function AboutStats() {
  const t = useTranslations('about.stats')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  const items = t.raw('items') as Array<{ value: string; label: string }>

  return (
    <section ref={ref} aria-label={t('eyebrow')}>
      <p className="mb-10 font-mono text-xs uppercase tracking-widest text-accent">
        {t('eyebrow')}
      </p>
      <div className="grid grid-cols-3 gap-6 md:gap-8">
        {items.map((item, i) => (
          <motion.div
            key={i}
            className="space-y-1"
            initial={reducedMotion ? false : 'hidden'}
            animate={inView ? 'visible' : 'hidden'}
            variants={reducedMotion ? {} : fadeUp}
            transition={{ ...defaultTransition, delay: i * 0.08 }}
          >
            <p className="text-5xl font-semibold tracking-tight text-accent">{item.value}</p>
            <p className="text-sm text-fg-muted">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
