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
import { cn } from '@/lib/utils'

interface FidelityFrame {
  label: string
  fidelity: 'wireframe' | 'midfi' | 'hifi'
  elevated?: boolean
}

function WireframeFrame({ fidelity, label, elevated }: FidelityFrame) {
  const isWireframe = fidelity === 'wireframe'
  const isMidfi = fidelity === 'midfi'
  const isHifi = fidelity === 'hifi'

  return (
    <div className={cn('flex flex-col gap-2', elevated && 'ring-1 ring-accent/30')}>
      <div
        className={cn(
          'aspect-[16/10] overflow-hidden rounded-lg border',
          isWireframe && 'border-dashed border-border bg-transparent',
          isMidfi && 'border-border bg-bg-elevated/40',
          isHifi && 'border-border bg-bg-elevated',
        )}
      >
        {/* Simulated screen content */}
        <div className="flex h-full flex-col p-3">
          {/* Header row */}
          <div
            className={cn(
              'mb-2 h-4 w-full rounded',
              isWireframe && 'border border-dashed border-border',
              isMidfi && 'bg-fg-subtle/20',
              isHifi && 'bg-fg-subtle/30',
            )}
          />
          {/* Body rows */}
          <div className="flex-1 space-y-1.5">
            {[80, 60, 70].map((w, i) => (
              <div
                key={i}
                className={cn(
                  'h-2.5 rounded',
                  isWireframe && 'border border-dashed border-border',
                  isMidfi && 'bg-fg-subtle/20',
                  isHifi && 'bg-fg-subtle/20',
                )}
                style={{ width: `${w}%` }}
              />
            ))}
            {/* CTA button row */}
            <div className="pt-2">
              <div
                className={cn(
                  'h-5 w-24 rounded',
                  isWireframe && 'border-2 border-dashed border-border',
                  isMidfi && 'bg-fg-subtle/30',
                  isHifi && 'bg-accent',
                )}
              />
            </div>
          </div>
        </div>
      </div>
      <p className="text-center font-mono text-xs text-fg-subtle">{label}</p>
    </div>
  )
}

export function UiuxSection() {
  const t = useTranslations('services')
  const tl = useTranslations('services.labels')
  const tu = useTranslations('services.uiux')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const framesRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const framesInView = useInView(framesRef, { once: true, margin: '-15%' })

  const steps = [
    { number: '01', label: tu('process1Label'), desc: tu('process1Desc') },
    { number: '02', label: tu('process2Label'), desc: tu('process2Desc') },
    { number: '03', label: tu('process3Label'), desc: tu('process3Desc') },
    { number: '04', label: tu('process4Label'), desc: tu('process4Desc') },
  ]

  const frames: FidelityFrame[] = [
    { label: tu('frame1Label'), fidelity: 'wireframe' },
    { label: tu('frame2Label'), fidelity: 'midfi' },
    { label: tu('frame3Label'), fidelity: 'hifi', elevated: true },
  ]

  return (
    <ServiceSectionShell id="uiux" index="05" total="06" tag={t('uiux.title')}>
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
            {tu('problemHook')}
          </h2>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-fg-muted">
            {tu('problemBody')}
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
            {tu('solutionTitle')}
          </h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-fg-muted">{tu('solutionBody')}</p>
        </motion.div>

        {/* Wireframe progression */}
        <div ref={framesRef}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {frames.map((frame, i) => (
              <motion.div
                key={frame.fidelity}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
                animate={
                  framesInView || reducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.95 }
                }
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.4, delay: 0.1 + i * 0.15, ease: easings.outExpo }
                }
              >
                <WireframeFrame {...frame} />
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
            {tu('stack')}
          </p>
        </div>

        {/* CTA */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-8">
          <Link
            href="/contact?service=uiux"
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
