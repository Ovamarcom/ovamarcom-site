'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function MissionVision() {
  const tm = useTranslations('about.mission')
  const tv = useTranslations('about.vision')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section ref={ref} className="grid gap-16 md:grid-cols-2 md:gap-24">
      {/* Mission */}
      <motion.div
        className="space-y-4"
        initial={reducedMotion ? false : 'hidden'}
        animate={inView ? 'visible' : 'hidden'}
        variants={reducedMotion ? {} : fadeUp}
        transition={defaultTransition}
      >
        <p className="font-mono text-xs uppercase tracking-widest text-accent">{tm('eyebrow')}</p>
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{tm('heading')}</h2>
        <p className="max-w-prose leading-relaxed text-fg-muted">{tm('body')}</p>
      </motion.div>

      {/* Vision */}
      <motion.div
        className="space-y-4"
        initial={reducedMotion ? false : 'hidden'}
        animate={inView ? 'visible' : 'hidden'}
        variants={reducedMotion ? {} : fadeUp}
        transition={{ ...defaultTransition, delay: 0.1 }}
      >
        <p className="font-mono text-xs uppercase tracking-widest text-accent">{tv('eyebrow')}</p>
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{tv('heading')}</h2>
        <p className="max-w-prose leading-relaxed text-fg-muted">{tv('body')}</p>
      </motion.div>
    </section>
  )
}
