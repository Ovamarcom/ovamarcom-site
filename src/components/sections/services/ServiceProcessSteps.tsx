'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, stagger, defaultTransition, easings } from '@/lib/motion'

interface Step {
  number: string
  label: string
  desc: string
}

interface ServiceProcessStepsProps {
  steps: Step[]
}

const CONNECTOR_PATH = 'M 4 6 C 80 2, 160 10, 300 6 C 440 2, 560 10, 700 6 C 800 2, 860 10, 896 6'

export function ServiceProcessSteps({ steps }: ServiceProcessStepsProps) {
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <div ref={ref} className="relative">
      <motion.ol
        className="relative grid gap-8 md:grid-cols-4"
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
          <path
            d={CONNECTOR_PATH}
            stroke="rgb(var(--color-border))"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <motion.path
            d={CONNECTOR_PATH}
            stroke="rgb(var(--color-accent))"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: reducedMotion ? 1 : 0 }}
            animate={{ pathLength: inView || reducedMotion ? 1 : 0 }}
            transition={
              reducedMotion ? { duration: 0 } : { duration: 0.9, delay: 0.4, ease: easings.outExpo }
            }
          />
        </svg>

        {steps.map((step, i) => (
          <motion.li
            key={i}
            className="relative flex flex-col"
            variants={reducedMotion ? {} : fadeUp}
            transition={defaultTransition}
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-bg-elevated font-mono text-sm font-semibold tabular-nums text-accent">
              {step.number}
            </div>
            <h4 className="mb-1 font-semibold text-foreground">{step.label}</h4>
            <p className="text-sm leading-relaxed text-fg-muted">{step.desc}</p>
          </motion.li>
        ))}
      </motion.ol>
    </div>
  )
}
