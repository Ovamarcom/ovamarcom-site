'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Check, ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const WEEKS = [1, 2, 3, 4, 5, 6] as const

function SprintTimeline({
  inView,
  reducedMotion,
  labels,
}: {
  inView: boolean
  reducedMotion: boolean
  labels: string[]
}) {
  return (
    <div className="rounded-xl border border-border bg-bg-elevated/40 p-8">
      <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
        {WEEKS.map((w, i) => (
          <motion.div
            key={w}
            className="flex flex-col items-center gap-3"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={inView || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={
              reducedMotion ? { duration: 0 } : { duration: 0.4, delay: i * 0.1, ease: 'easeOut' }
            }
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full border font-mono text-xs font-semibold ${
                w === 6
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border bg-bg-elevated text-fg-subtle'
              }`}
            >
              W{w}
            </div>
            <p className="text-center font-mono text-xs leading-tight text-fg-muted">{labels[i]}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-2">
        <div className="h-px flex-1 bg-gradient-to-r from-border via-accent/30 to-accent/60" />
      </div>
      <p className="mt-3 font-mono text-xs text-fg-subtle">Next.js · Postgres · Stripe · Vercel</p>
    </div>
  )
}

export function MvpSprint() {
  const t = useTranslations('store.packages.mvpSprint')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const visualInView = useInView(visualRef, { once: true, margin: '-15%' })

  const items = [t('items.0'), t('items.1'), t('items.2'), t('items.3'), t('items.4'), t('items.5')]

  const weekLabels = [t('week1'), t('week2'), t('week3'), t('week4'), t('week5'), t('week6')]

  return (
    <article id="mvp-sprint" className="scroll-mt-24">
      <div ref={ref} className="space-y-12">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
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
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                {t('name')}
              </h2>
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
                href="/contact?package=mvp-sprint"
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

          {/* Right: placeholder for visual alignment */}
          <div className="hidden md:block" />
        </div>

        {/* Full-width timeline */}
        <div ref={visualRef}>
          <SprintTimeline inView={visualInView} reducedMotion={reducedMotion} labels={weekLabels} />
        </div>
      </div>
    </article>
  )
}
