'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Check, ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

function AgentLoop({
  inView,
  reducedMotion,
  step1,
  step2,
  step3,
}: {
  inView: boolean
  reducedMotion: boolean
  step1: string
  step2: string
  step3: string
}) {
  const nodes = [
    { label: step1, accent: false, angle: 210 },
    { label: step2, accent: true, angle: 330 },
    { label: step3, accent: false, angle: 90 },
  ]

  return (
    <div className="rounded-xl border border-border bg-bg-elevated/40 p-8">
      <div className="relative mx-auto h-48 w-48">
        {/* Circle path */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 192 192" aria-hidden="true">
          <motion.circle
            cx="96"
            cy="96"
            r="68"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-border"
            strokeDasharray="4 6"
            initial={reducedMotion ? false : { pathLength: 0 }}
            animate={inView || reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 1.2, ease: 'easeInOut' }}
          />
        </svg>

        {nodes.map((node, i) => {
          const rad = (node.angle * Math.PI) / 180
          const x = 96 + 68 * Math.cos(rad)
          const y = 96 + 68 * Math.sin(rad)

          return (
            <motion.div
              key={node.label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: x, top: y }}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.8 }}
              animate={
                inView || reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
              }
              transition={reducedMotion ? { duration: 0 } : { duration: 0.4, delay: i * 0.2 + 0.4 }}
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-full border text-center font-mono text-xs font-semibold leading-tight ${
                  node.accent
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border bg-bg-elevated text-fg-muted'
                }`}
              >
                {node.label}
              </div>
            </motion.div>
          )
        })}
      </div>

      <p className="mt-4 text-center font-mono text-xs text-fg-subtle">
        LangChain · Claude API · React streaming UI
      </p>
    </div>
  )
}

export function BuildAiAgent() {
  const t = useTranslations('store.packages.buildAiAgent')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const visualInView = useInView(visualRef, { once: true, margin: '-15%' })

  const items = [t('items.0'), t('items.1'), t('items.2'), t('items.3'), t('items.4'), t('items.5')]

  return (
    <article id="build-ai-agent" className="scroll-mt-24">
      <div ref={ref} className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
        {/* Left: copy */}
        <div className="space-y-8">
          <motion.div
            initial={reducedMotion ? false : 'hidden'}
            animate={inView ? 'visible' : 'hidden'}
            variants={reducedMotion ? {} : fadeUp}
            transition={defaultTransition}
          >
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              {t('tag')}
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{t('name')}</h2>
            <p className="mt-2 text-lg text-fg-muted">{t('tagline')}</p>
          </motion.div>

          <motion.div
            className="flex items-baseline gap-4"
            initial={reducedMotion ? false : 'hidden'}
            animate={inView ? 'visible' : 'hidden'}
            variants={reducedMotion ? {} : fadeUp}
            transition={{ ...defaultTransition, delay: 0.08 }}
          >
            <span className="text-4xl font-semibold tracking-tight">{t('price')}</span>
            <span className="font-mono text-sm text-fg-muted">{t('deliveryDays')}</span>
          </motion.div>

          <motion.p
            className="leading-relaxed text-fg-muted"
            initial={reducedMotion ? false : 'hidden'}
            animate={inView ? 'visible' : 'hidden'}
            variants={reducedMotion ? {} : fadeUp}
            transition={{ ...defaultTransition, delay: 0.12 }}
          >
            {t('description')}
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : 'hidden'}
            animate={inView ? 'visible' : 'hidden'}
            variants={reducedMotion ? {} : fadeUp}
            transition={{ ...defaultTransition, delay: 0.16 }}
          >
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-fg-subtle">
              {t('includes')}
            </p>
            <ul className="space-y-3">
              {items.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm leading-relaxed text-fg-muted"
                >
                  <Check size={14} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="flex flex-wrap items-center gap-4 border-t border-border pt-6"
            initial={reducedMotion ? false : 'hidden'}
            animate={inView ? 'visible' : 'hidden'}
            variants={reducedMotion ? {} : fadeUp}
            transition={{ ...defaultTransition, delay: 0.2 }}
          >
            <Link
              href="/contact?package=build-ai-agent"
              className="group inline-flex items-center gap-2 font-medium text-accent hover:text-accent-hover"
            >
              {t('cta')}
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <p className="text-xs text-fg-subtle">{t('note')}</p>
          </motion.div>
        </div>

        {/* Right: loop visual */}
        <div ref={visualRef} className="flex items-center justify-center">
          <AgentLoop
            inView={visualInView}
            reducedMotion={reducedMotion}
            step1={t('visualStep1')}
            step2={t('visualStep2')}
            step3={t('visualStep3')}
          />
        </div>
      </div>
    </article>
  )
}
