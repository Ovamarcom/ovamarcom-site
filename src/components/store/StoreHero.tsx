'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowDown } from 'lucide-react'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function StoreHero() {
  const t = useTranslations('store.hero')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <section ref={ref} className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-4xl px-6 md:px-8">
        <motion.p
          className="mb-4 font-mono text-xs uppercase tracking-widest text-accent"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ ...defaultTransition, delay: 0 }}
        >
          {t('eyebrow')}
        </motion.p>

        <motion.h1
          className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl lg:text-7xl"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : fadeUp}
          transition={{ ...defaultTransition, delay: 0.05 }}
        >
          {t('heading')}
        </motion.h1>

        <motion.p
          className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted md:text-xl"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : fadeUp}
          transition={{ ...defaultTransition, delay: 0.12 }}
        >
          {t('subhead')}
        </motion.p>

        <motion.a
          href="#packages"
          className="mt-10 inline-flex items-center gap-2 font-mono text-sm text-fg-muted transition-colors hover:text-foreground"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ ...defaultTransition, delay: 0.22 }}
        >
          {t('cta')}
          <ArrowDown size={14} aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  )
}
