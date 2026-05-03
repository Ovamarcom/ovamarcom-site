'use client' // needs framer-motion + state + browser APIs

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { ChevronDown } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useScrolled } from '@/hooks/useScrolled'
import { fadeUp, durations, easings } from '@/lib/motion'
import { Container } from '@/components/layout/Container'
import { cn } from '@/lib/utils'

function HeroBrushstroke({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <svg
      viewBox="0 0 600 40"
      fill="none"
      preserveAspectRatio="none"
      className="absolute -bottom-3 start-0 w-full"
      aria-hidden="true"
    >
      <motion.path
        d="M 8 28 C 120 8, 280 8, 380 24 S 540 32, 592 18"
        stroke="rgb(215 70 40)"
        strokeWidth="12"
        strokeLinecap="round"
        initial={{ pathLength: reducedMotion ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                duration: durations.hero,
                delay: 0.5,
                ease: easings.outExpo,
              }
        }
      />
    </svg>
  )
}

export function Hero() {
  const t = useTranslations('home.hero')
  const reducedMotion = useReducedMotion()
  const scrolled = useScrolled(10)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const headline = t('headline') // "Building SaaS & Web3 systems."
  const words = headline.split(' ')

  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden pt-24 text-center"
    >
      <Container className="flex flex-col items-center">
        {/* Headline word reveal */}
        <h1 className="relative text-5xl font-semibold tracking-tight text-foreground md:text-7xl">
          <motion.span
            className="inline-flex flex-wrap justify-center gap-x-[0.25em]"
            initial="hidden"
            animate="visible"
            variants={
              reducedMotion
                ? {}
                : {
                    hidden: {},
                    visible: {
                      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
                    },
                  }
            }
          >
            {words.map((word, i) => {
              const isLast = i === words.length - 1
              return (
                <motion.span
                  key={i}
                  className={cn('relative inline-block', isLast && 'pb-4')}
                  variants={reducedMotion ? {} : fadeUp}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { duration: durations.base, ease: easings.outExpo }
                  }
                >
                  {word}
                  {/* Brushstroke under last word "systems." */}
                  {isLast && <HeroBrushstroke reducedMotion={reducedMotion} />}
                </motion.span>
              )
            })}
          </motion.span>
        </h1>

        {/* Subhead */}
        <motion.p
          className="mt-8 text-lg text-fg-muted md:text-2xl"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.5, delay: 1.4 }}
        >
          {t('subhead')
            .split('. ')
            .filter(Boolean)
            .map((segment, i, arr) => (
              <span key={i}>
                {segment}
                {i < arr.length - 1 && (
                  <>
                    <span className="text-accent">.</span>{' '}
                  </>
                )}
                {i === arr.length - 1 && <span className="text-accent">.</span>}
              </span>
            ))}
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: durations.base, delay: 1.7, ease: easings.outExpo }
          }
        >
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-lg bg-accent px-6 font-medium text-accent-fg transition-colors duration-fast hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {t('primaryCta')}
          </Link>
          <Link
            href="/store"
            className="inline-flex h-11 items-center rounded-lg border border-border px-6 font-medium text-foreground transition-colors duration-fast hover:bg-bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {t('secondaryCta')}
          </Link>
        </motion.div>

        {/* Scroll cue */}
        <AnimatePresence>
          {mounted && !scrolled && (
            <motion.div
              className="absolute bottom-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, 6, 0] }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.4, delay: 2.2 },
                y: {
                  duration: 2.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 2.2,
                },
              }}
              aria-label={t('scrollCue')}
              tabIndex={-1}
            >
              <ChevronDown size={20} className="text-fg-subtle" aria-hidden="true" />
            </motion.div>
          )}
        </AnimatePresence>
      </Container>

      {/* Decorative background gradient */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(215,70,40,0.06) 0%, transparent 70%)',
        }}
      />
    </section>
  )
}
