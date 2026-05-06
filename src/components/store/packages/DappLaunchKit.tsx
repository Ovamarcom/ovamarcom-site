'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Check, ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

function FlowArc({ inView, reducedMotion }: { inView: boolean; reducedMotion: boolean }) {
  const t = useTranslations('store.packages.dappLaunchKit')

  const steps: Array<{ key: string; label: string; accent?: boolean }> = [
    { key: 'visualStep1', label: t('visualStep1') },
    { key: 'visualStep2', label: t('visualStep2') },
    { key: 'visualStep3', label: t('visualStep3'), accent: true },
  ]

  return (
    <div className="rounded-xl border border-border bg-bg-elevated/40 p-4 sm:p-8">
      <div className="flex items-center justify-center gap-0">
        {steps.map((step, i) => (
          <div key={step.key} className="flex items-center">
            <motion.div
              className="flex flex-col items-center gap-2"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={inView || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.4, delay: i * 0.18, ease: 'easeOut' }
              }
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border font-mono text-xs font-semibold tracking-widest sm:h-16 sm:w-16 ${
                  step.accent
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border bg-bg-elevated text-fg-muted'
                }`}
              >
                {step.label}
              </div>
            </motion.div>
            {i < steps.length - 1 && (
              <motion.div
                className="mx-1 h-px w-6 bg-gradient-to-r from-border to-accent/40 sm:mx-3 sm:w-12"
                initial={reducedMotion ? false : { scaleX: 0, originX: 0 }}
                animate={inView || reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                transition={
                  reducedMotion ? { duration: 0 } : { duration: 0.4, delay: i * 0.18 + 0.2 }
                }
              />
            )}
          </div>
        ))}
      </div>
      <p className="mt-6 text-center font-mono text-xs text-fg-subtle">
        Wagmi · Viem · Hardhat · MetaMask · WalletConnect
      </p>
    </div>
  )
}

export function DappLaunchKit() {
  const t = useTranslations('store.packages.dappLaunchKit')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const visualInView = useInView(visualRef, { once: true, margin: '-15%' })

  const items = [t('items.0'), t('items.1'), t('items.2'), t('items.3'), t('items.4'), t('items.5')]

  return (
    <article id="dapp-launch-kit" className="scroll-mt-24">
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
              href="/contact?package=dapp-launch-kit"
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

        {/* Right: visual */}
        <div ref={visualRef} className="flex items-center">
          <div className="w-full">
            <FlowArc inView={visualInView} reducedMotion={reducedMotion} />
          </div>
        </div>
      </div>
    </article>
  )
}
