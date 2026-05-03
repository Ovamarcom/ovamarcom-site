'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight, Shield, Eye, Crosshair } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, defaultTransition, easings } from '@/lib/motion'
import { ServiceSectionShell } from './ServiceSectionShell'
import { ServiceProcessSteps } from './ServiceProcessSteps'

const SOLIDITY_LINES = [
  '// SPDX-License-Identifier: MIT',
  'pragma solidity ^0.8.24;',
  '',
  'import "@openzeppelin/contracts/access/Ownable.sol";',
  'import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";',
  '',
  'contract VaultManager is Ownable, ReentrancyGuard {',
  '    mapping(address => uint256) private _balances;',
  '',
  '    /// @dev Slither: reentrancy-eth — guarded',
  '    function withdraw(uint256 amount) external nonReentrant {',
  '        require(_balances[msg.sender] >= amount, "insufficient");',
  '        _balances[msg.sender] -= amount;',
  '        (bool ok,) = msg.sender.call{ value: amount }("");',
  '        require(ok, "transfer failed");',
  '    }',
  '}',
]

interface OutcomeCardProps {
  icon: React.ReactNode
  title: string
  body: string
  delay: number
  inView: boolean
  reducedMotion: boolean
}

function OutcomeCard({ icon, title, body, delay, inView, reducedMotion }: OutcomeCardProps) {
  return (
    <motion.div
      className="flex flex-col gap-4 rounded-xl border border-border bg-bg-elevated/40 p-6"
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={reducedMotion ? { duration: 0 } : { duration: 0.5, delay, ease: easings.outExpo }}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-bg-elevated text-accent">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-foreground">{title}</h4>
        <p className="mt-1 text-sm leading-relaxed text-fg-muted">{body}</p>
      </div>
    </motion.div>
  )
}

export function Web3Section() {
  const t = useTranslations('services')
  const tl = useTranslations('services.labels')
  const tw = useTranslations('services.web3')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const codeRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const codeInView = useInView(codeRef, { once: true, margin: '-15%' })

  const steps = [
    { number: '01', label: tw('process1Label'), desc: tw('process1Desc') },
    { number: '02', label: tw('process2Label'), desc: tw('process2Desc') },
    { number: '03', label: tw('process3Label'), desc: tw('process3Desc') },
    { number: '04', label: tw('process4Label'), desc: tw('process4Desc') },
  ]

  const outcomeCards = [
    {
      icon: <Shield size={18} aria-hidden="true" />,
      title: tw('outcome1Title'),
      body: tw('outcome1Body'),
    },
    {
      icon: <Crosshair size={18} aria-hidden="true" />,
      title: tw('outcome2Title'),
      body: tw('outcome2Body'),
    },
    {
      icon: <Eye size={18} aria-hidden="true" />,
      title: tw('outcome3Title'),
      body: tw('outcome3Body'),
    },
  ]

  return (
    <ServiceSectionShell id="web3" index="02" total="03" tag={t('web3.title')}>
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
            {tw('problemHook')}
          </h2>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-fg-muted">
            {tw('problemBody')}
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
            {tw('solutionTitle')}
          </h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-fg-muted">{tw('solutionBody')}</p>
        </motion.div>

        {/* Solidity code reveal */}
        <div ref={codeRef} className="rounded-xl border border-border bg-bg-elevated/40 p-6 md:p-8">
          <div className="mb-4 text-xs text-fg-subtle">— {tw('codePeekLabel')}</div>
          <div className="overflow-x-auto">
            {SOLIDITY_LINES.map((line, i) => (
              <motion.div
                key={i}
                className="font-mono text-sm leading-relaxed"
                initial={reducedMotion ? false : { opacity: 0, x: -8 }}
                animate={codeInView || reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.25, delay: i * 0.04, ease: 'easeOut' }
                }
              >
                {line === '' ? (
                  <span className="block h-4" />
                ) : (
                  <span
                    className={
                      line.startsWith('//')
                        ? 'text-fg-subtle'
                        : line.startsWith('pragma') || line.startsWith('import')
                          ? 'text-fg-muted'
                          : line.includes('function') ||
                              line.includes('mapping') ||
                              line.includes('contract')
                            ? 'text-accent'
                            : 'text-foreground'
                    }
                  >
                    {line}
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Outcome cards */}
        <div>
          <p className="mb-8 font-mono text-xs uppercase tracking-widest text-accent">
            {tl('outcomes')}
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {outcomeCards.map((card, i) => (
              <OutcomeCard
                key={i}
                {...card}
                delay={0.1 + i * 0.1}
                inView={inView}
                reducedMotion={reducedMotion}
              />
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
            {tw('stack')}
          </p>
        </div>

        {/* Section CTA */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-8">
          <Link
            href="/contact?service=web3"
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
            {tl('viewAudits')} <span className="text-xs text-fg-subtle">{tl('comingSoon')}</span>
          </span>
        </div>
      </div>
    </ServiceSectionShell>
  )
}
