'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function AboutStats() {
  const t = useTranslations('about.stats')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  const items = [
    { value: t('items.0.value'), label: t('items.0.label') },
    { value: t('items.1.value'), label: t('items.1.label') },
    { value: t('items.2.value'), label: t('items.2.label') },
    { value: t('items.3.value'), label: t('items.3.label') },
  ]

  return (
    <section ref={ref} aria-label={t('eyebrow')}>
      <p className="mb-10 font-mono text-xs uppercase tracking-widest text-accent">
        {t('eyebrow')}
      </p>
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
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
