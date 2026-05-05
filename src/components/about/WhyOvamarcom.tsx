'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function WhyOvamarcom() {
  const t = useTranslations('about.why')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  const reasons = [
    { title: t('reasons.0.title'), body: t('reasons.0.body') },
    { title: t('reasons.1.title'), body: t('reasons.1.body') },
    { title: t('reasons.2.title'), body: t('reasons.2.body') },
    { title: t('reasons.3.title'), body: t('reasons.3.body') },
  ]

  return (
    <section ref={ref} aria-labelledby="why-heading">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">{t('eyebrow')}</p>
      <h2 id="why-heading" className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
        {t('heading')}
      </h2>

      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        {reasons.map((reason, i) => (
          <motion.div
            key={i}
            className="card-hover space-y-3 rounded-xl border border-border/50 bg-bg-elevated/30 p-6"
            initial={reducedMotion ? false : 'hidden'}
            animate={inView ? 'visible' : 'hidden'}
            variants={reducedMotion ? {} : fadeUp}
            transition={{ ...defaultTransition, delay: i * 0.1 }}
          >
            <div className="h-1 w-8 rounded-full bg-accent" aria-hidden="true" />
            <h3 className="font-semibold">{reason.title}</h3>
            <p className="text-sm leading-relaxed text-fg-muted">{reason.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
