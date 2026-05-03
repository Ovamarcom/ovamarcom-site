'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, fadeIn, defaultTransition, easings, durations } from '@/lib/motion'
import { Underline } from '@/components/brand/Underline'
import { Container } from '@/components/layout/Container'

interface IndexRowProps {
  number: string
  href: string
  label: string
  meta: string
  reducedMotion: boolean
  delay: number
}

function IndexRow({ number, href, label, meta, reducedMotion, delay }: IndexRowProps) {
  return (
    <motion.a
      href={href}
      className="group -mx-4 flex items-center gap-4 rounded-md border-b border-border px-4 py-6 transition-colors hover:bg-bg-elevated/30 md:gap-6 md:py-8"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reducedMotion ? { duration: 0 } : { duration: durations.base, delay, ease: easings.outExpo }
      }
    >
      <span className="w-8 shrink-0 font-mono text-sm text-fg-muted md:w-10 md:text-base">
        {number}
      </span>
      <span className="hidden text-fg-subtle md:block" aria-hidden="true">
        ──
      </span>
      <span className="flex-1 text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent md:text-4xl lg:text-5xl">
        {label}
      </span>
      <span className="hidden font-mono text-sm text-fg-muted md:block">{meta}</span>
      <ArrowRight
        size={20}
        className="shrink-0 text-fg-muted transition-all group-hover:translate-x-1 group-hover:text-accent md:size-6"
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

  const line3 = t('h1Line3')
  const highlightWord = t('h1Line3HighlightWord')
  const line3Parts = line3.split(highlightWord)
  const line3Pre = line3Parts[0] ?? ''
  const line3Post = line3Parts[1] ?? ''

  const rows = [
    { number: '01', href: '#saas', label: t('rowSaas'), meta: t('rowSaasMeta') },
    { number: '02', href: '#web3', label: t('rowWeb3'), meta: t('rowWeb3Meta') },
    { number: '03', href: '#mvp', label: t('rowMvp'), meta: t('rowMvpMeta') },
  ]

  return (
    <header
      ref={ref}
      className="relative flex min-h-[90vh] flex-col justify-center overflow-hidden pb-16 pt-24"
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
          <motion.span
            className="flex flex-wrap items-baseline gap-x-4"
            initial={reducedMotion ? false : { opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: durations.base, delay: 0.3, ease: easings.outExpo }
            }
          >
            {line3Pre}
            <Underline>{highlightWord}</Underline>
            {line3Post}
            <ArrowUpRight
              className="ms-2 inline-block self-center opacity-40"
              size={48}
              aria-hidden="true"
            />
          </motion.span>
        </h1>

        {/* Top divider */}
        <div className="relative mt-12 md:mt-16">
          <motion.div
            className="origin-start h-px w-full bg-border"
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={
              reducedMotion ? { duration: 0 } : { duration: 0.6, delay: 0.4, ease: 'easeOut' }
            }
          />
        </div>

        {/* Index rows */}
        <nav aria-label="Services index">
          <div className="border-t-0">
            {rows.map((row, i) => (
              <IndexRow
                key={row.href}
                {...row}
                reducedMotion={reducedMotion}
                delay={0.5 + i * 0.1}
              />
            ))}
          </div>
        </nav>

        {/* Bottom divider */}
        <motion.div
          className="origin-start h-px w-full bg-border"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.4, delay: 0.9 }}
        />

        {/* Subline */}
        <motion.p
          className="mt-12 text-lg text-fg-muted md:text-xl"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : fadeUp}
          transition={{ ...defaultTransition, delay: 0.9 }}
        >
          {t('subline')}
        </motion.p>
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
