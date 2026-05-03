'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, fadeIn, defaultTransition } from '@/lib/motion'
import { ServiceSectionShell } from './ServiceSectionShell'
import { ServiceProcessSteps } from './ServiceProcessSteps'

function ArchitectureDiagram({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<SVGSVGElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const show = inView || reducedMotion

  const pathAnim = (delay: number) => ({
    initial: { pathLength: reducedMotion ? 1 : 0 },
    animate: { pathLength: show ? 1 : 0 },
    transition: reducedMotion
      ? { duration: 0 }
      : { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  })

  const textAnim = (delay: number) => ({
    initial: { opacity: reducedMotion ? 1 : 0 },
    animate: { opacity: show ? 1 : 0 },
    transition: reducedMotion ? { duration: 0 } : { duration: 0.3, delay },
  })

  return (
    <div className="aspect-square w-full overflow-hidden rounded-2xl border border-border bg-bg-elevated/40 p-8">
      <svg
        ref={ref}
        viewBox="0 0 400 400"
        className="h-full w-full"
        aria-label="SaaS multi-tenant architecture: two tenants connect to a typed API layer, which connects to a Postgres database with row-level security"
        role="img"
      >
        {/* Tenant A */}
        <motion.rect
          x="40"
          y="40"
          width="110"
          height="60"
          rx="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-fg-muted"
          {...pathAnim(0.1)}
        />
        <motion.text
          x="95"
          y="76"
          textAnchor="middle"
          style={{ fill: 'rgb(var(--color-fg-muted))', fontSize: '12px', fontFamily: 'monospace' }}
          {...textAnim(0.55)}
        >
          tenant A
        </motion.text>

        {/* Tenant B */}
        <motion.rect
          x="250"
          y="40"
          width="110"
          height="60"
          rx="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-fg-muted"
          {...pathAnim(0.3)}
        />
        <motion.text
          x="305"
          y="76"
          textAnchor="middle"
          style={{ fill: 'rgb(var(--color-fg-muted))', fontSize: '12px', fontFamily: 'monospace' }}
          {...textAnim(0.75)}
        >
          tenant B
        </motion.text>

        {/* Line A → API */}
        <motion.path
          d="M 95 100 L 200 180"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          className="text-fg-muted/60"
          {...pathAnim(0.7)}
        />

        {/* Line B → API */}
        <motion.path
          d="M 305 100 L 200 180"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          className="text-fg-muted/60"
          {...pathAnim(0.8)}
        />

        {/* API box — accent stroke */}
        <motion.rect
          x="145"
          y="180"
          width="110"
          height="60"
          rx="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-accent"
          {...pathAnim(1.0)}
        />
        <motion.text
          x="200"
          y="216"
          textAnchor="middle"
          style={{
            fill: 'rgb(var(--color-foreground))',
            fontSize: '12px',
            fontFamily: 'monospace',
          }}
          {...textAnim(1.45)}
        >
          API · typed
        </motion.text>

        {/* Line API → DB */}
        <motion.path
          d="M 200 240 L 200 300"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          className="text-fg-muted/60"
          {...pathAnim(1.5)}
        />

        {/* DB box */}
        <motion.rect
          x="145"
          y="300"
          width="110"
          height="60"
          rx="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-fg-muted"
          {...pathAnim(1.7)}
        />
        <motion.text
          x="200"
          y="336"
          textAnchor="middle"
          style={{ fill: 'rgb(var(--color-fg-muted))', fontSize: '12px', fontFamily: 'monospace' }}
          {...textAnim(2.15)}
        >
          Postgres · RLS
        </motion.text>
      </svg>
    </div>
  )
}

export function SaaSSection() {
  const t = useTranslations('services')
  const tl = useTranslations('services.labels')
  const ts = useTranslations('services.saas')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  const steps = [
    { number: '01', label: ts('process1Label'), desc: ts('process1Desc') },
    { number: '02', label: ts('process2Label'), desc: ts('process2Desc') },
    { number: '03', label: ts('process3Label'), desc: ts('process3Desc') },
    { number: '04', label: ts('process4Label'), desc: ts('process4Desc') },
  ]

  return (
    <ServiceSectionShell id="saas" index="01" total="03" tag={t('saas.title')}>
      <div ref={ref} className="space-y-20">
        {/* Problem + Diagram */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <motion.div
            className="md:col-span-7"
            initial={reducedMotion ? false : 'hidden'}
            animate={inView ? 'visible' : 'hidden'}
            variants={reducedMotion ? {} : fadeUp}
            transition={defaultTransition}
          >
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              {tl('problem')}
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              {ts('problemHook')}
            </h2>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-fg-muted">
              {ts('problemBody')}
            </p>
          </motion.div>

          <motion.div
            className="md:col-span-5"
            initial={reducedMotion ? false : 'hidden'}
            animate={inView ? 'visible' : 'hidden'}
            variants={reducedMotion ? {} : fadeIn}
            transition={{ ...defaultTransition, delay: 0.2 }}
          >
            <ArchitectureDiagram reducedMotion={reducedMotion} />
          </motion.div>
        </div>

        {/* Solution */}
        <motion.div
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
              {ts('outcome1Number')}
              <span className="text-accent">{ts('outcome1Suffix')}</span>
            </div>
            <div className="text-sm leading-relaxed text-fg-muted">{ts('outcome1Label')}</div>
          </div>
          <div className="space-y-2">
            <div className="font-mono text-5xl font-semibold tracking-tighter md:text-7xl">
              {ts('outcome2Number')}
              <span className="text-accent">{ts('outcome2Suffix')}</span>
            </div>
            <div className="text-sm leading-relaxed text-fg-muted">{ts('outcome2Label')}</div>
          </div>
          <div className="space-y-2">
            <div className="font-mono text-5xl font-semibold tracking-tighter md:text-7xl">
              {ts('outcome3Number')}
              <span className="text-accent">{ts('outcome3Suffix')}</span>
            </div>
            <div className="text-sm leading-relaxed text-fg-muted">{ts('outcome3Label')}</div>
          </div>
        </motion.div>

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

        {/* Code peek */}
        <div className="rounded-xl border border-border bg-bg-elevated/40 p-6">
          <div className="mb-3 text-xs text-fg-subtle">— {ts('codePeekLabel')}</div>
          <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-relaxed text-foreground">
            {`// multi-tenant query — RLS enforced
const orders = await db
  .select()
  .from(ordersTable)
  .where(eq(ordersTable.tenantId, ctx.tenantId));`}
          </pre>
        </div>

        {/* Section CTA */}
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
