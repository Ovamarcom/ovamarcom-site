'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Check, ArrowRight, ShieldCheck } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const SEVERITY_LEVELS = [
  { label: 'Critical', color: 'text-red-400', count: 0 },
  { label: 'High', color: 'text-orange-400', count: 0 },
  { label: 'Medium', color: 'text-yellow-400', count: 1 },
  { label: 'Low', color: 'text-fg-muted', count: 3 },
] as const

function AuditVisual({
  inView,
  badge,
  reducedMotion,
}: {
  inView: boolean
  badge: string
  reducedMotion: boolean
}) {
  return (
    <div className="rounded-xl border border-border bg-bg-elevated/40 p-8">
      <div className="mb-6 flex items-center gap-3">
        <ShieldCheck size={18} className="text-accent" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
          Audit Report
        </span>
      </div>

      <div className="space-y-3">
        {SEVERITY_LEVELS.map((level, i) => (
          <motion.div
            key={level.label}
            className="flex items-center justify-between rounded border border-border/50 bg-background/60 px-4 py-3"
            initial={reducedMotion ? false : { opacity: 0, x: -8 }}
            animate={inView || reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
            transition={
              reducedMotion ? { duration: 0 } : { duration: 0.3, delay: i * 0.1, ease: 'easeOut' }
            }
          >
            <span className={`text-sm font-medium ${level.color}`}>{level.label}</span>
            <span className="font-mono text-sm text-fg-muted">{level.count} found</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-6 flex items-center gap-3 rounded border border-accent/30 bg-accent/5 px-4 py-3"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={inView || reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
        transition={reducedMotion ? { duration: 0 } : { duration: 0.4, delay: 0.5 }}
      >
        <Check size={14} className="text-accent" aria-hidden="true" />
        <span className="font-mono text-sm font-semibold text-accent">{badge}</span>
      </motion.div>

      <p className="mt-4 font-mono text-xs text-fg-subtle">Solidity · Slither · Manual review</p>
    </div>
  )
}

export function SmartContractAudit() {
  const t = useTranslations('store.packages.smartContractAudit')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const visualInView = useInView(visualRef, { once: true, margin: '-15%' })

  const items = [t('items.0'), t('items.1'), t('items.2'), t('items.3'), t('items.4'), t('items.5')]

  return (
    <article id="smart-contract-audit" className="scroll-mt-24">
      <div ref={ref} className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
        {/* Left: visual (reversed column order on desktop) */}
        <div ref={visualRef} className="order-last flex items-center md:order-first">
          <div className="w-full">
            <AuditVisual
              inView={visualInView}
              badge={t('visualBadge')}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>

        {/* Right: copy */}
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
              href="/contact?package=smart-contract-audit"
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
      </div>
    </article>
  )
}
