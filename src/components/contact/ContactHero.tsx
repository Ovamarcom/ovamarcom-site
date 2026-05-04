'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function ContactHero() {
  const t = useTranslations('contact.hero')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <section ref={ref} className="py-20 md:py-28">
      <motion.p
        className="mb-4 font-mono text-xs uppercase tracking-widest text-accent"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ ...defaultTransition, delay: 0 }}
      >
        {t('eyebrow')}
      </motion.p>

      <motion.h1
        className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl"
        initial={reducedMotion ? false : 'hidden'}
        animate={inView ? 'visible' : 'hidden'}
        variants={reducedMotion ? {} : fadeUp}
        transition={{ ...defaultTransition, delay: 0.05 }}
      >
        {t('heading')}
      </motion.h1>

      <motion.p
        className="mt-4 max-w-lg text-lg leading-relaxed text-fg-muted"
        initial={reducedMotion ? false : 'hidden'}
        animate={inView ? 'visible' : 'hidden'}
        variants={reducedMotion ? {} : fadeUp}
        transition={{ ...defaultTransition, delay: 0.12 }}
      >
        {t('subhead')}
      </motion.p>
    </section>
  )
}
