'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { ChevronDown } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useScrolled } from '@/hooks/useScrolled'
import { Container } from '@/components/layout/Container'

// The brand mark path — same geometry as SymbolMark.tsx and public/icon.svg
const MARK_PATH = 'M 5 76 C 0 112, 48 118, 88 112 C 128 106, 144 38, 148 4 L 178 76'

export function Hero() {
  const t = useTranslations('home.hero')
  const reducedMotion = useReducedMotion()
  const scrolled = useScrolled(10)
  const [mounted, setMounted] = useState(false)
  const rm = reducedMotion

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden pt-20"
    >
      {/* ── Brand mark: signs the page ── */}
      {/* It draws itself while the headline is reading. Not a background effect.
          The mark IS the animation: it writes a single continuous stroke, then rests.
          Opacity kept low so text reads cleanly over it. */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 180 120" fill="none" className="hero-mark" role="presentation">
          <motion.path
            d={MARK_PATH}
            stroke="rgb(215 70 40)"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            style={{ strokeWidth: 'var(--hero-mark-stroke, 8px)' }}
            initial={rm ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={
              rm
                ? { duration: 0 }
                : {
                    pathLength: {
                      duration: 1.2,
                      ease: [0.4, 0, 0.2, 1],
                    },
                    opacity: { duration: 0.05 },
                  }
            }
          />
          {/* Accent dot — appears last, like the period of a signature */}
          <motion.circle
            cx="137"
            cy="76"
            r="7"
            fill="rgb(215 70 40)"
            initial={rm ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={
              rm
                ? { duration: 0 }
                : {
                    delay: 1.1,
                    duration: 0.25,
                    ease: [0.34, 1.56, 0.64, 1],
                  }
            }
            style={{ transformOrigin: '137px 76px' }}
          />
        </svg>
      </div>

      {/* ── Content ── */}
      <Container className="relative z-10 flex flex-col items-center text-center">
        {/* Headline — appears while mark is drawing */}
        <motion.h1
          className="max-w-3xl text-5xl font-semibold leading-[1.06] tracking-tight text-foreground md:text-7xl"
          initial={rm ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            rm
              ? { duration: 0 }
              : {
                  duration: 0.55,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
        >
          {t('headline')}
        </motion.h1>

        {/* Subhead */}
        <motion.p
          className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-fg-muted"
          initial={rm ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={rm ? { duration: 0 } : { duration: 0.4, delay: 0.65 }}
        >
          {t('subhead')
            .split(' · ')
            .map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && (
                  <span className="mx-1 text-accent" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
          initial={rm ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            rm ? { duration: 0 } : { duration: 0.4, delay: 0.85, ease: [0.22, 1, 0.36, 1] }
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
      </Container>

      {/* Scroll cue */}
      <AnimatePresence>
        {mounted && !scrolled && (
          <motion.div
            className="absolute bottom-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 6, 0] }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.4, delay: 1.5 },
              y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 },
            }}
            aria-label={t('scrollCue')}
            tabIndex={-1}
          >
            <ChevronDown size={20} className="text-fg-subtle" aria-hidden="true" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
