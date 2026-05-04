'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { Container } from '@/components/layout/Container'

interface CategoryHeaderProps {
  label: string
  tagline: string
  count: string
}

export function CategoryHeader({ label, tagline, count }: CategoryHeaderProps) {
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <div ref={ref} className="py-20 md:py-28">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          {/* Lines + label */}
          <div className="flex items-center gap-4">
            <motion.span
              className="origin-end h-px flex-1 bg-border"
              initial={reducedMotion ? false : { scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={
                reducedMotion ? { duration: 0 } : { duration: 0.5, delay: 0.1, ease: 'easeOut' }
              }
            />
            <motion.span
              className="font-mono text-xs uppercase tracking-widest text-accent"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.3, delay: 0.4 }}
            >
              {label}
            </motion.span>
            <motion.span
              className="origin-start h-px flex-1 bg-border"
              initial={reducedMotion ? false : { scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={
                reducedMotion ? { duration: 0 } : { duration: 0.5, delay: 0.1, ease: 'easeOut' }
              }
            />
          </div>

          {/* Tagline */}
          <motion.p
            className="mt-5 text-sm italic text-fg-muted"
            initial={reducedMotion ? false : 'hidden'}
            animate={inView ? 'visible' : 'hidden'}
            variants={reducedMotion ? {} : fadeUp}
            transition={{ ...defaultTransition, delay: 0.5 }}
          >
            {tagline}
          </motion.p>

          {/* Count indicator */}
          <motion.p
            className="mt-2 font-mono text-xs text-fg-subtle"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.3, delay: 0.6 }}
          >
            {count}
          </motion.p>
        </div>
      </Container>
    </div>
  )
}
