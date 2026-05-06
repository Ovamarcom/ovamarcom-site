'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, stagger, defaultTransition, easings } from '@/lib/motion'
import { Container } from '@/components/layout/Container'
import { CodeSnippetDecor } from '@/components/decor/CodeSnippetDecor'

const STEP_KEYS = ['discovery', 'architecture', 'build', 'launch'] as const

const CONNECTOR_PATH = 'M 4 6 C 80 2, 160 10, 300 6 C 440 2, 560 10, 700 6 C 800 2, 860 10, 896 6'

export function Process() {
  const t = useTranslations('home.process')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="process" ref={ref} className="relative py-24">
      <CodeSnippetDecor variant="typescript" position="top-left" />
      <Container>
        <motion.div
          className="mb-16 text-center"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : fadeUp}
          transition={defaultTransition}
        >
          <p className="mb-3 text-sm uppercase tracking-widest text-accent">{t('eyebrow')}</p>
          <h2 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            {t('heading')}
          </h2>
        </motion.div>

        <motion.ol
          className="relative grid gap-10 md:grid-cols-4"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : stagger}
        >
          {/* Brushstroke connector — desktop only */}
          <svg
            viewBox="0 0 900 12"
            fill="none"
            className="absolute start-0 top-6 hidden h-3 w-full -translate-y-1/2 md:block"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Track in border color */}
            <path
              d={CONNECTOR_PATH}
              stroke="rgb(var(--color-border))"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Animated accent draw-on */}
            <motion.path
              d={CONNECTOR_PATH}
              stroke="rgb(var(--color-accent))"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: reducedMotion ? 1 : 0 }}
              animate={{ pathLength: inView ? 1 : 0 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.9, delay: 0.4, ease: easings.outExpo }
              }
            />
          </svg>

          {STEP_KEYS.map((key, i) => (
            <motion.li
              key={key}
              className="relative flex flex-col"
              variants={reducedMotion ? {} : fadeUp}
              transition={defaultTransition}
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-bg-elevated text-sm font-semibold tabular-nums text-accent">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {t(`steps.${key}.title`)}
              </h3>
              <p className="text-sm text-fg-muted">{t(`steps.${key}.body`)}</p>
            </motion.li>
          ))}
        </motion.ol>
      </Container>
    </section>
  )
}
