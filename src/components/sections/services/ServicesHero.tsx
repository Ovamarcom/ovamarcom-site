'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, fadeIn, defaultTransition, easings, durations } from '@/lib/motion'
import { Container } from '@/components/layout/Container'

interface ServiceRowProps {
  index: string
  href: string
  label: string
  meta: string
  reducedMotion: boolean
  delay: number
}

function ServiceRow({ index, href, label, meta, reducedMotion, delay }: ServiceRowProps) {
  return (
    <motion.a
      href={href}
      className="group flex items-center gap-3 border-b border-border py-4 transition-colors hover:text-accent"
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reducedMotion ? { duration: 0 } : { duration: durations.base, delay, ease: easings.outExpo }
      }
    >
      <span className="w-6 shrink-0 font-mono text-xs text-fg-subtle">{index}</span>
      <span className="flex-1 font-medium transition-colors group-hover:text-accent">{label}</span>
      <span className="hidden font-mono text-xs text-fg-subtle md:block">{meta}</span>
      <ArrowRight
        size={14}
        className="shrink-0 text-fg-subtle transition-all group-hover:translate-x-0.5 group-hover:text-accent"
        aria-hidden="true"
      />
    </motion.a>
  )
}

export function ServicesHero() {
  const t = useTranslations('services.hero')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  const columns = [
    {
      labelKey: 'web3Label' as const,
      rows: [
        {
          index: '01',
          href: '#smart-contracts',
          rowKey: 'row01' as const,
          metaKey: 'row01Meta' as const,
        },
        { index: '02', href: '#dapp', rowKey: 'row02' as const, metaKey: 'row02Meta' as const },
      ],
      colDelay: 0.4,
    },
    {
      labelKey: 'saasLabel' as const,
      rows: [
        {
          index: '03',
          href: '#saas-product',
          rowKey: 'row03' as const,
          metaKey: 'row03Meta' as const,
        },
        { index: '04', href: '#mvp', rowKey: 'row04' as const, metaKey: 'row04Meta' as const },
      ],
      colDelay: 0.5,
    },
    {
      labelKey: 'itLabel' as const,
      rows: [
        { index: '05', href: '#uiux', rowKey: 'row05' as const, metaKey: 'row05Meta' as const },
        { index: '06', href: '#mobile', rowKey: 'row06' as const, metaKey: 'row06Meta' as const },
      ],
      colDelay: 0.6,
    },
  ]

  return (
    <header
      ref={ref}
      className="relative flex min-h-[85dvh] flex-col justify-center overflow-hidden pb-16 pt-24"
    >
      <Container>
        {/* Eyebrow */}
        <motion.p
          className="mb-8 font-mono text-sm uppercase tracking-widest text-fg-muted"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : fadeIn}
          transition={{ ...defaultTransition, delay: 0 }}
        >
          {t('eyebrow')}
        </motion.p>

        {/* Headline */}
        <h1 className="mb-0 text-6xl font-semibold leading-[0.95] tracking-tighter md:text-8xl lg:text-9xl">
          <motion.span
            className="block"
            initial={reducedMotion ? false : { opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: durations.base, delay: 0.1, ease: easings.outExpo }
            }
          >
            {t('h1Line1')}
          </motion.span>
          <motion.span
            className="block"
            initial={reducedMotion ? false : { opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: durations.base, delay: 0.2, ease: easings.outExpo }
            }
          >
            {t('h1Line2')}
          </motion.span>
        </h1>

        {/* Subline */}
        <motion.p
          className="mt-6 text-lg text-fg-muted md:text-xl"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : fadeUp}
          transition={{ ...defaultTransition, delay: 0.3 }}
        >
          {t('subline')}
        </motion.p>

        {/* Divider */}
        <motion.div
          className="origin-start my-12 h-px w-full bg-border"
          initial={reducedMotion ? false : { scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={
            reducedMotion ? { duration: 0 } : { duration: 0.6, delay: 0.35, ease: 'easeOut' }
          }
        />

        {/* 3-column service index */}
        <nav aria-label="Services index">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            {columns.map((col) => (
              <motion.div
                key={col.labelKey}
                initial={reducedMotion ? false : 'hidden'}
                animate={inView ? 'visible' : 'hidden'}
                variants={reducedMotion ? {} : fadeIn}
                transition={{ ...defaultTransition, delay: col.colDelay }}
              >
                <p className="mb-4 font-mono text-xs uppercase tracking-widest text-accent">
                  {t(col.labelKey)}
                </p>
                {col.rows.map((row, i) => (
                  <ServiceRow
                    key={row.rowKey}
                    index={row.index}
                    href={row.href}
                    label={t(row.rowKey)}
                    meta={t(row.metaKey)}
                    reducedMotion={reducedMotion}
                    delay={col.colDelay + 0.05 + i * 0.06}
                  />
                ))}
              </motion.div>
            ))}
          </div>
        </nav>
      </Container>

      {/* Decorative gradient */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 80% 20%, rgba(215,70,40,0.04) 0%, transparent 70%)',
        }}
      />
    </header>
  )
}
