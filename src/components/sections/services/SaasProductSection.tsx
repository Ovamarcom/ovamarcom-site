'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { useCountUp } from '@/hooks/useCountUp'
import { ServiceSectionShell } from './ServiceSectionShell'
import { ServiceProcessSteps } from './ServiceProcessSteps'

const BAR_HEIGHTS = [15, 22, 30, 48, 70, 58, 72, 55, 68, 80, 82, 95, 100, 100]

function DashboardMockup({
  inView,
  reducedMotion,
  labels,
}: {
  inView: boolean
  reducedMotion: boolean
  labels: { revenue: string; users: string; mrr: string; now: string }
}) {
  const active = inView && !reducedMotion
  const revenue = useCountUp(48290, 800, active)
  const users = useCountUp(1247, 800, active)
  const mrr = useCountUp(4820, 800, active)

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-bg-elevated/40">
      {/* Top bar */}
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-fg-subtle/40" />
        <span className="h-2 w-2 rounded-full bg-fg-subtle/40" />
        <span className="h-2 w-2 rounded-full bg-accent" />
        <div className="ms-auto h-4 w-20 rounded bg-border/50" />
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-3 divide-x divide-border">
        <div className="p-4">
          <div className="font-mono text-xs text-fg-muted">{labels.revenue}</div>
          <div className="mt-1 font-mono text-xl font-semibold text-foreground">
            ${revenue.toLocaleString()}
          </div>
          <div className="mt-1 font-mono text-xs text-fg-subtle">↑ 12.4%</div>
        </div>
        <div className="p-4">
          <div className="font-mono text-xs text-fg-muted">{labels.users}</div>
          <div className="mt-1 font-mono text-xl font-semibold text-foreground">
            {users.toLocaleString()}
          </div>
          <div className="mt-1 font-mono text-xs text-fg-subtle">↑ 8.1%</div>
        </div>
        <div className="p-4">
          <div className="font-mono text-xs text-fg-muted">{labels.mrr}</div>
          <div className="mt-1 font-mono text-xl font-semibold text-foreground">
            ${mrr.toLocaleString()}
          </div>
          <div className="mt-1 font-mono text-xs text-fg-subtle">↑ 5.2%</div>
        </div>
      </div>

      {/* Chart area */}
      <div className="border-t border-border px-4 py-4">
        <div className="flex h-20 items-end gap-1">
          {BAR_HEIGHTS.map((h, i) => {
            const isLast = i === BAR_HEIGHTS.length - 1
            return (
              <div
                key={i}
                className={`flex-1 rounded-t transition-all duration-500 ${isLast ? 'bg-accent' : 'bg-border'}`}
                style={{
                  height: inView || reducedMotion ? `${h}%` : '0%',
                  transitionDelay: reducedMotion ? '0ms' : `${i * 30}ms`,
                }}
              />
            )
          })}
        </div>
        <div className="mt-1 flex justify-end">
          <span className="font-mono text-xs text-accent">{labels.now}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="border-t border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-fg-muted">Active users</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-foreground transition-all duration-700"
              style={{ width: inView || reducedMotion ? '72%' : '0%' }}
            />
          </div>
          <span className="font-mono text-xs text-fg-muted">72%</span>
        </div>
      </div>
    </div>
  )
}

export function SaasProductSection() {
  const t = useTranslations('services')
  const tl = useTranslations('services.labels')
  const ts = useTranslations('services.saasProduct')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const dashRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const dashInView = useInView(dashRef, { once: true, margin: '-15%' })

  const steps = [
    { number: '01', label: ts('process1Label'), desc: ts('process1Desc') },
    { number: '02', label: ts('process2Label'), desc: ts('process2Desc') },
    { number: '03', label: ts('process3Label'), desc: ts('process3Desc') },
    { number: '04', label: ts('process4Label'), desc: ts('process4Desc') },
  ]

  return (
    <ServiceSectionShell id="saas-product" index="03" total="06" tag={t('saasProduct.title')}>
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
            {ts('problemHook')}
          </h2>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-fg-muted">
            {ts('problemBody')}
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
            {ts('solutionTitle')}
          </h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-fg-muted">{ts('solutionBody')}</p>
        </motion.div>

        {/* Dashboard mockup */}
        <div ref={dashRef}>
          <DashboardMockup
            inView={dashInView}
            reducedMotion={reducedMotion}
            labels={{
              revenue: ts('kpiRevenue'),
              users: ts('kpiUsers'),
              mrr: ts('kpiMrr'),
              now: ts('kpiNow'),
            }}
          />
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
            {ts('stack')}
          </p>
        </div>

        {/* CTA */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-8">
          <Link
            href="/contact?service=saas"
            className="group inline-flex items-center gap-2 font-medium text-accent hover:text-accent-hover"
          >
            {tl('talkToUs')}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <span className="text-sm text-fg-muted">
            {tl('viewCases')} <span className="text-xs text-fg-subtle">{tl('comingSoon')}</span>
          </span>
        </div>
      </div>
    </ServiceSectionShell>
  )
}
