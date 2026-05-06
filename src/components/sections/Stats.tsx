'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useCountUp } from '@/hooks/useCountUp'
import { fadeUp, stagger, defaultTransition } from '@/lib/motion'
import { Container } from '@/components/layout/Container'
import { STATS } from '@/lib/constants'

type StatItemProps = {
  value: number
  suffix: string
  label: string
  prefix: string
  active: boolean
  reducedMotion: boolean
}

function StatItem({ value, suffix, label, prefix, active, reducedMotion }: StatItemProps) {
  const count = useCountUp(value, 1500, active && !reducedMotion)
  const displayed = reducedMotion ? value : count

  return (
    <motion.div
      className="flex flex-col items-center text-center"
      variants={reducedMotion ? {} : fadeUp}
      transition={defaultTransition}
    >
      <span className="text-5xl font-semibold tabular-nums text-foreground md:text-6xl">
        {displayed}
        <span className="text-5xl text-accent md:text-6xl">{suffix}</span>
      </span>
      <span className="mt-3 font-mono text-xs text-fg-subtle">
        <span className="text-accent/50">[</span>
        <span className="text-accent/70">{prefix}</span>
        {displayed}
        <span className="ms-0.5 text-fg-muted">{label}</span>
        <span className="text-accent/50">]</span>
      </span>
    </motion.div>
  )
}

export function Stats() {
  const t = useTranslations('home.stats')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  const items = [
    { ...STATS.projects, label: ` ${t('projects')}`, prefix: '+' },
    { ...STATS.clients, label: ` ${t('clients')}`, prefix: '@' },
    { ...STATS.years, label: `+ ${t('years')}`, prefix: 'v' },
  ]

  return (
    <section id="stats" ref={ref} className="py-24">
      <Container>
        <motion.div
          className="grid grid-cols-3 gap-8"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : stagger}
        >
          {items.map((stat, i) => (
            <div key={stat.label} className={i > 0 ? 'border-s border-border' : ''}>
              <StatItem
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                prefix={stat.prefix}
                active={inView}
                reducedMotion={reducedMotion}
              />
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
