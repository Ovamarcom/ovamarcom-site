'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function ClientShowcase() {
  const t = useTranslations('about.clients')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  const names = Array.from({ length: 19 }, (_, i) => t(`names.${i}` as Parameters<typeof t>[0]))

  return (
    <section ref={ref} aria-labelledby="clients-heading">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">{t('eyebrow')}</p>
      <h2 id="clients-heading" className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
        {t('heading')}
      </h2>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {names.map((name, i) => (
          <motion.div
            key={name}
            className="flex items-center gap-3 rounded-lg border border-border/50 bg-bg-elevated/30 px-4 py-3"
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={inView || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={
              reducedMotion ? { duration: 0 } : { duration: 0.3, delay: i * 0.04, ease: 'easeOut' }
            }
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-bg-elevated font-mono text-xs font-semibold text-accent">
              {name.charAt(0)}
            </div>
            <span className="truncate text-sm text-fg-muted">{name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
