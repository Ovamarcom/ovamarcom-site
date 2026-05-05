'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, defaultTransition, easings } from '@/lib/motion'
import { ServiceSectionShell } from './ServiceSectionShell'
import { ServiceProcessSteps } from './ServiceProcessSteps'

function PhoneMockup({
  inView,
  reducedMotion,
  labels,
}: {
  inView: boolean
  reducedMotion: boolean
  labels: { welcome: string; subtitle: string; cta: string; platforms: string }
}) {
  return (
    <div className="flex flex-col items-center gap-6">
      {/* Phone frame */}
      <motion.div
        className="relative w-[200px] overflow-hidden rounded-[36px] border-2 border-border bg-bg-elevated/40"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
        animate={inView || reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.5, ease: easings.outExpo as [number, number, number, number] }
        }
      >
        {/* Status bar */}
        <div className="flex items-center justify-between px-5 py-3">
          <span className="font-mono text-[10px] text-fg-subtle/60">9:41</span>
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-fg-subtle/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-fg-subtle/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-fg-subtle/60" />
          </div>
        </div>

        {/* Screen content */}
        <div className="flex flex-col px-5 pb-10 pt-4">
          {/* App icon placeholder */}
          <div className="mb-6 h-10 w-10 rounded-xl border border-border bg-background" />

          {/* Welcome text */}
          <p className="font-mono text-[11px] font-semibold leading-snug text-foreground">
            {labels.welcome}
          </p>
          <p className="mt-1 font-mono text-[9px] leading-relaxed text-fg-muted">
            {labels.subtitle}
          </p>

          {/* CTA button with tap pulse */}
          <div className="relative mt-6 inline-flex w-full items-center">
            <div className="flex w-full items-center justify-between rounded-lg bg-foreground px-3 py-2">
              <span className="font-mono text-[9px] text-background">{labels.cta}</span>
              <ArrowRight size={10} className="text-background" aria-hidden="true" />
            </div>

            {/* Tap pulse — vermilion dot at CTA right edge */}
            {!reducedMotion && (
              <span className="absolute -right-1 -top-1">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-accent" />
                </span>
              </span>
            )}
          </div>

          {/* Progress dots */}
          <div className="mt-6 flex justify-center gap-1.5">
            <span className="h-1.5 w-4 rounded-full bg-foreground" />
            <span className="h-1.5 w-1.5 rounded-full bg-border" />
            <span className="h-1.5 w-1.5 rounded-full bg-border" />
          </div>
        </div>

        {/* Home indicator */}
        <div className="flex justify-center pb-3">
          <span className="h-1 w-16 rounded-full bg-fg-subtle/30" />
        </div>
      </motion.div>

      {/* Platform labels */}
      <motion.p
        className="font-mono text-xs text-fg-muted"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={inView || reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        transition={reducedMotion ? { duration: 0 } : { duration: 0.4, delay: 0.4 }}
      >
        {labels.platforms}
      </motion.p>
    </div>
  )
}

export function MobileSection() {
  const t = useTranslations('services')
  const tl = useTranslations('services.labels')
  const tm = useTranslations('services.mobile')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const phoneRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const phoneInView = useInView(phoneRef, { once: true, margin: '-15%' })

  const steps = [
    { number: '01', label: tm('process1Label'), desc: tm('process1Desc') },
    { number: '02', label: tm('process2Label'), desc: tm('process2Desc') },
    { number: '03', label: tm('process3Label'), desc: tm('process3Desc') },
    { number: '04', label: tm('process4Label'), desc: tm('process4Desc') },
  ]

  return (
    <ServiceSectionShell id="mobile" index="06" total="06" tag={t('mobile.title')}>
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

        {/* Phone mockup */}
        <div ref={phoneRef} className="flex justify-center md:justify-start">
          <PhoneMockup
            inView={phoneInView}
            reducedMotion={reducedMotion}
            labels={{
              welcome: tm('phoneWelcome'),
              subtitle: tm('phoneSubtitle'),
              cta: tm('phoneCta'),
              platforms: tm('platforms'),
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
            {tm('stack')}
          </p>
        </div>

        {/* CTA */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-8">
          <Link
            href="/contact?service=mobile"
            className="group inline-flex items-center gap-2 font-medium text-accent hover:text-accent-hover"
          >
            {tl('ctaMobile')}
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
