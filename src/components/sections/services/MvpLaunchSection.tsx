'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, defaultTransition, easings } from '@/lib/motion'
import { ServiceSectionShell } from './ServiceSectionShell'

const WEEKS = [1, 2, 3, 4, 5, 6] as const

interface TimelineNodeProps {
  week: number
  title: string
  sub: string
  inView: boolean
  reducedMotion: boolean
}

function TimelineNode({ week, title, sub, inView, reducedMotion }: TimelineNodeProps) {
  const delay = 0.3 + (week - 1) * 0.08
  return (
    <motion.div
      className="flex flex-col items-start gap-2"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={reducedMotion ? { duration: 0 } : { duration: 0.4, delay, ease: easings.outExpo }}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-elevated font-mono text-sm font-semibold tabular-nums text-accent">
        W{week}
      </div>
      <div className="font-semibold text-foreground">{title}</div>
      <div className="text-sm text-fg-muted">{sub}</div>
    </motion.div>
  )
}

export function MvpLaunchSection() {
  const t = useTranslations('services')
  const tl = useTranslations('services.labels')
  const tm = useTranslations('services.mvp')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const timelineInView = useInView(timelineRef, { once: true, margin: '-10%' })

  const weekData = WEEKS.map((w) => ({
    week: w,
    title: tm(`week${w}Title` as Parameters<typeof tm>[0]),
    sub: tm(`week${w}Sub` as Parameters<typeof tm>[0]),
  }))

  return (
    <ServiceSectionShell id="mvp" index="04" total="06" tag={t('mvp.title')}>
      <div ref={ref} className="space-y-20">
        {/* Problem */}
        <motion.div
          className="max-w-3xl"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : fadeUp}
          transition={defaultTransition}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-accent">{tl('problem')}</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            {tm('problemHook')}
          </h2>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-fg-muted">
            {tm('problemBody')}
          </p>
        </motion.div>

        {/* Solution */}
        <motion.div
          className="max-w-3xl"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : fadeUp}
          transition={{ ...defaultTransition, delay: 0.1 }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {tl('solution')}
          </p>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
            {tm('solutionTitle')}
          </h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-fg-muted">{tm('solutionBody')}</p>
        </motion.div>

        {/* 6-week timeline */}
        <div ref={timelineRef}>
          <p className="mb-8 font-mono text-xs uppercase tracking-widest text-accent">
            {tl('process')}
          </p>
          <div className="relative">
            {/* Brushstroke arc connector — desktop only */}
            <svg
              viewBox="0 0 900 20"
              fill="none"
              className="absolute start-0 top-5 hidden h-5 w-full -translate-y-1/2 md:block"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 4 10 C 80 4, 160 16, 300 10 C 440 4, 560 16, 700 10 C 800 4, 860 16, 896 10"
                stroke="rgb(var(--color-border))"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <motion.path
                d="M 4 10 C 80 4, 160 16, 300 10 C 440 4, 560 16, 700 10 C 800 4, 860 16, 896 10"
                stroke="rgb(var(--color-accent))"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: reducedMotion ? 1 : 0 }}
                animate={{ pathLength: timelineInView || reducedMotion ? 1 : 0 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 1.0, delay: 0.2, ease: easings.outExpo }
                }
              />
            </svg>

            <div className="grid grid-cols-2 gap-6 md:grid-cols-6 md:gap-4">
              {weekData.map(({ week, title, sub }) => (
                <TimelineNode
                  key={week}
                  week={week}
                  title={title}
                  sub={sub}
                  inView={timelineInView}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Outcome stats */}
        <motion.div
          className="grid grid-cols-1 gap-8 border-y border-border py-12 md:grid-cols-3 md:gap-12 md:py-16"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : fadeUp}
          transition={{ ...defaultTransition, delay: 0.15 }}
        >
          <div className="space-y-2">
            <div className="font-mono text-5xl font-semibold tracking-tighter md:text-7xl">
              {tm('outcome1Number')}
            </div>
            <div className="text-sm leading-relaxed text-fg-muted">{tm('outcome1Label')}</div>
          </div>
          <div className="space-y-2">
            <div className="font-mono text-5xl font-semibold tracking-tighter text-accent md:text-7xl">
              {tm('outcome2Word')}
            </div>
            <div className="text-sm leading-relaxed text-fg-muted">{tm('outcome2Label')}</div>
          </div>
          <div className="space-y-2">
            <div className="font-mono text-5xl font-semibold tracking-tighter md:text-7xl">
              {tm('outcome3Symbol')}
              <span className="text-accent">→</span>
            </div>
            <div className="text-sm leading-relaxed text-fg-muted">{tm('outcome3Label')}</div>
          </div>
        </motion.div>

        {/* Stack */}
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">
            {tl('stack')}
          </p>
          <p className="font-mono text-sm leading-loose text-fg-muted md:text-base">
            {tm('stack')}
          </p>
        </div>

        {/* Section CTA */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-8">
          <Link
            href="/contact?service=mvp"
            className="group inline-flex items-center gap-2 font-medium text-accent hover:text-accent-hover"
          >
            {tl('ctaMvp')}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <span className="text-sm text-fg-muted">
            {tl('viewPlaybook')} <span className="text-xs text-fg-subtle">{tl('comingSoon')}</span>
          </span>
        </div>
      </div>
    </ServiceSectionShell>
  )
}
