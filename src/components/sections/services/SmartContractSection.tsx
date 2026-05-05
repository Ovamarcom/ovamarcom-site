'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { ServiceSectionShell } from './ServiceSectionShell'
import { ServiceProcessSteps } from './ServiceProcessSteps'
import { cn } from '@/lib/utils'

const CODE_LINES: Array<{ line: string; accent: boolean }> = [
  { line: 'contract PaymentEscrow {', accent: false },
  { line: '  address public owner;', accent: false },
  { line: '  uint256 public balance;', accent: false },
  { line: '', accent: false },
  { line: '  function deposit() public payable {', accent: false },
  { line: '    balance += msg.value;', accent: false },
  { line: '  }', accent: false },
  { line: '', accent: false },
  { line: '  function release() public {', accent: false },
  { line: '    require(msg.sender == owner);', accent: true },
  { line: '    payable(owner).transfer(balance);', accent: false },
  { line: '  }', accent: false },
  { line: '}', accent: false },
]

function SolidityReveal({ inView, reducedMotion }: { inView: boolean; reducedMotion: boolean }) {
  return (
    <div className="rounded-xl border border-border bg-bg-elevated/40 p-6 md:p-8">
      <div className="mb-4 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-fg-subtle" />
        <span className="h-2 w-2 rounded-full bg-fg-subtle" />
        <span className="h-2 w-2 rounded-full bg-accent" />
        <span className="ms-2 font-mono text-xs text-fg-subtle">PaymentEscrow.sol</span>
      </div>
      <div className="overflow-x-auto">
        {CODE_LINES.map((item, i) => (
          <motion.div
            key={i}
            className={cn(
              'flex gap-4 font-mono text-sm leading-relaxed',
              item.accent && 'border-s-2 border-accent ps-3',
            )}
            initial={reducedMotion ? false : { opacity: 0, x: -6 }}
            animate={inView || reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -6 }}
            transition={
              reducedMotion ? { duration: 0 } : { duration: 0.2, delay: i * 0.05, ease: 'easeOut' }
            }
          >
            <span className="w-6 shrink-0 select-none text-end text-xs leading-relaxed text-fg-subtle/40">
              {item.line !== '' ? i + 1 : ''}
            </span>
            {item.line === '' ? (
              <span className="block h-5" />
            ) : (
              <span className={item.accent ? 'text-accent' : 'text-foreground'}>{item.line}</span>
            )}
          </motion.div>
        ))}
      </div>
      {/* Audit badges */}
      <div className="mt-6 flex gap-3">
        <span className="rounded border border-border px-3 py-1 font-mono text-xs text-fg-muted">
          ✓ Audited
        </span>
        <span className="rounded border border-border px-3 py-1 font-mono text-xs text-fg-muted">
          ✓ Gas optimised
        </span>
      </div>
    </div>
  )
}

export function SmartContractSection() {
  const t = useTranslations('services')
  const tl = useTranslations('services.labels')
  const ts = useTranslations('services.smartContracts')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const codeRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const codeInView = useInView(codeRef, { once: true, margin: '-15%' })

  const steps = [
    { number: '01', label: ts('process1Label'), desc: ts('process1Desc') },
    { number: '02', label: ts('process2Label'), desc: ts('process2Desc') },
    { number: '03', label: ts('process3Label'), desc: ts('process3Desc') },
    { number: '04', label: ts('process4Label'), desc: ts('process4Desc') },
  ]

  return (
    <ServiceSectionShell id="smart-contracts" index="01" total="06" tag={t('smartContracts.title')}>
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

        {/* Solidity code reveal */}
        <div ref={codeRef}>
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-accent">
            {ts('codePeekLabel')}
          </p>
          <SolidityReveal inView={codeInView} reducedMotion={reducedMotion} />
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

        {/* Section CTA */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-8">
          <Link
            href="/contact?service=smart-contracts"
            className="group inline-flex items-center gap-2 font-medium text-accent hover:text-accent-hover"
          >
            {tl('ctaSmartContracts')}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <span className="text-sm text-fg-muted">
            {tl('viewAudits')} <span className="text-xs text-fg-subtle">{tl('comingSoon')}</span>
          </span>
        </div>
      </div>
    </ServiceSectionShell>
  )
}
