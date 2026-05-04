'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight, Wallet, Code2, FileCheck2 } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, defaultTransition, easings } from '@/lib/motion'
import { ServiceSectionShell } from './ServiceSectionShell'
import { ServiceProcessSteps } from './ServiceProcessSteps'

function WalletFlow({
  inView,
  reducedMotion,
  flowLabel,
}: {
  inView: boolean
  reducedMotion: boolean
  flowLabel: string
}) {
  const nodes = [
    { label: 'WALLET', icon: Wallet },
    { label: 'FRONTEND', icon: Code2 },
    { label: 'CONTRACT', icon: FileCheck2 },
  ]

  return (
    <div className="rounded-xl border border-border bg-bg-elevated/40 p-6 md:p-10">
      {/* Node row */}
      <div className="relative flex items-center justify-between gap-4">
        {nodes.map((node, i) => {
          const Icon = node.icon
          return (
            <div key={node.label} className="flex flex-1 flex-col items-center gap-3">
              <motion.div
                className="flex h-16 w-full max-w-[120px] flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 py-4"
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={inView || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.4, delay: 0.1 + i * 0.12, ease: easings.outExpo }
                }
              >
                <Icon size={16} className="text-fg-muted" aria-hidden="true" />
                <span className="font-mono text-xs text-fg-muted">{node.label}</span>
              </motion.div>

              {/* Arrow between nodes */}
              {i < nodes.length - 1 && (
                <motion.div
                  className="absolute hidden md:block"
                  style={{ left: `${33 * (i + 1) - 4}%`, top: '28px' }}
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={inView || reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  transition={
                    reducedMotion ? { duration: 0 } : { duration: 0.3, delay: 0.5 + i * 0.1 }
                  }
                >
                  <ArrowRight size={14} className="text-fg-subtle" aria-hidden="true" />
                </motion.div>
              )}
            </div>
          )
        })}
      </div>

      {/* Return loop label */}
      <motion.div
        className="mt-8 flex items-center gap-3"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={inView || reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        transition={reducedMotion ? { duration: 0 } : { duration: 0.4, delay: 0.8 }}
      >
        <div className="h-px flex-1 border-t border-dashed border-border" />
        <span className="font-mono text-xs text-accent">{flowLabel}</span>
        <div className="h-px flex-1 border-t border-dashed border-border" />
      </motion.div>
    </div>
  )
}

export function DappSection() {
  const t = useTranslations('services')
  const tl = useTranslations('services.labels')
  const td = useTranslations('services.dapp')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const flowRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const flowInView = useInView(flowRef, { once: true, margin: '-15%' })

  const steps = [
    { number: '01', label: td('process1Label'), desc: td('process1Desc') },
    { number: '02', label: td('process2Label'), desc: td('process2Desc') },
    { number: '03', label: td('process3Label'), desc: td('process3Desc') },
    { number: '04', label: td('process4Label'), desc: td('process4Desc') },
  ]

  const outcomeCards = [
    { title: td('outcome1Title'), body: td('outcome1Body') },
    { title: td('outcome2Title'), body: td('outcome2Body') },
    { title: td('outcome3Title'), body: td('outcome3Body') },
  ]

  return (
    <ServiceSectionShell id="dapp" index="02" total="06" tag={t('dapp.title')}>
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
            {td('problemHook')}
          </h2>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-fg-muted">
            {td('problemBody')}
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
            {td('solutionTitle')}
          </h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-fg-muted">{td('solutionBody')}</p>
        </motion.div>

        {/* Wallet flow visual */}
        <div ref={flowRef}>
          <WalletFlow
            inView={flowInView}
            reducedMotion={reducedMotion}
            flowLabel={td('flowLabel')}
          />
        </div>

        {/* Outcome cards */}
        <div>
          <p className="mb-8 font-mono text-xs uppercase tracking-widest text-accent">
            {tl('outcomes')}
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {outcomeCards.map((card, i) => (
              <motion.div
                key={i}
                className="rounded-xl border border-border bg-bg-elevated/40 p-6"
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.4, delay: 0.1 + i * 0.08, ease: easings.outExpo }
                }
              >
                <h4 className="font-semibold text-foreground">{card.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{card.body}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div>
          <p className="mb-8 font-mono text-xs uppercase tracking-widest text-accent">
            {tl('process')}
          </p>
          <ServiceProcessSteps steps={steps} />
        </div>

        {/* Stack */}
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">
            {tl('stack')}
          </p>
          <p className="font-mono text-sm leading-loose text-fg-muted md:text-base">
            {td('stack')}
          </p>
        </div>

        {/* CTA */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-8">
          <Link
            href="/contact?service=dapp"
            className="group inline-flex items-center gap-2 font-medium text-accent hover:text-accent-hover"
          >
            {tl('talkToUs')}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </ServiceSectionShell>
  )
}
