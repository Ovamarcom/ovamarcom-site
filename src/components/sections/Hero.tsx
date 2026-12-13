'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { ChevronDown } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useScrolled } from '@/hooks/useScrolled'
import { Container } from '@/components/layout/Container'
import { Eyebrow } from '@/components/brand/Eyebrow'
import { MetaStrip } from '@/components/brand/MetaStrip'
import { Hero3DLoader } from '@/components/hero/Hero3DLoader'

// The brand mark path — same geometry as SymbolMark.tsx and public/icon.svg.
// Kept as the structural fallback when 3D is unavailable.
const MARK_PATH = 'M 5 76 C 0 112, 48 118, 88 112 C 128 106, 144 38, 148 4 L 178 76'

/**
 * Hero — Doctrine + 3D edition.
 *
 * Layering (back to front):
 *   1. Radial flame warmth (CSS)
 *   2. SVG hero mark — always renders, doubles as 3D fallback
 *   3. Hero3DLoader — particle field, lg-only, fine-pointer-only, no reduced-motion
 *   4. Container with eyebrow, headline (italic-accent pivot), subhead, CTAs, meta strip
 */
export function Hero() {
  const t = useTranslations('home.hero')
  const reducedMotion = useReducedMotion()
  const scrolled = useScrolled(10)
  const [mounted, setMounted] = useState(false)
  const rm = reducedMotion

  useEffect(() => {
    setMounted(true)
  }, [])

  // Parse `<em>…</em>` so headlines can name their rhetorical pivot.
  const raw = t('headline')
  const match = raw.match(/^([\s\S]*?)\[([\s\S]*?)\]([\s\S]*)$/)
  const pre = match ? (match[1] ?? '') : raw
  const emphasis = match ? (match[2] ?? '') : ''
  const post = match ? (match[3] ?? '') : ''

  return (
    <section
      id="hero"
      className="relative flex min-h-[92dvh] flex-col items-center justify-center overflow-hidden pt-20"
    >
      {/* Radial warmth — restrained flame bleed from centre */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,91,41,0.05) 0%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* 3D engine — desktop, fine pointer, non-reduced-motion only */}
      <Hero3DLoader />

      {/* SVG brand mark — calligraphic signature, doubles as 3D fallback */}
      <div
        className="hero-mark-wrapper pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <motion.svg
          viewBox="0 0 180 120"
          fill="none"
          className="hero-mark"
          role="presentation"
          initial={{ scale: 1 }}
          animate={rm ? {} : { scale: [1, 1.02, 1] }}
          transition={
            rm
              ? { duration: 0 }
              : {
                  delay: 1.35,
                  duration: 0.5,
                  ease: [0.34, 1.56, 0.64, 1],
                  times: [0, 0.6, 1],
                }
          }
        >
          <defs>
            <filter id="hero-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
            </filter>
          </defs>
          <motion.path
            d={MARK_PATH}
            stroke="rgb(255 91 41)"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            style={{ strokeWidth: 'var(--hero-mark-stroke, 10px)', opacity: 0.3 }}
            filter="url(#hero-glow)"
            initial={rm ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={
              rm ? { duration: 0 } : { pathLength: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
            }
          />
          <motion.path
            d={MARK_PATH}
            stroke="rgb(255 91 41)"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            style={{ strokeWidth: 'var(--hero-mark-stroke, 10px)' }}
            initial={rm ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={
              rm
                ? { duration: 0 }
                : {
                    pathLength: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
                    opacity: { duration: 0.05 },
                  }
            }
          />
          <motion.circle
            cx="137"
            cy="76"
            r="7"
            fill="rgb(255 91 41)"
            initial={rm ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={
              rm ? { duration: 0 } : { delay: 1.1, duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }
            }
            style={{ transformOrigin: '137px 76px' }}
          />
        </motion.svg>
      </div>

      {/* Content */}
      <Container className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={rm ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={rm ? { duration: 0 } : { duration: 0.4, delay: 0.1 }}
        >
          <Eyebrow index="OV—001">{t('eyebrow')}</Eyebrow>
        </motion.div>

        <motion.h1
          className="mt-s3 max-w-4xl font-display font-extrabold leading-[0.96] tracking-tightest text-foreground"
          style={{ fontSize: 'clamp(48px, 9vw, 112px)' }}
          initial={rm ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            rm ? { duration: 0 } : { duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {emphasis ? (
            <>
              {pre}
              <span className="italic-accent text-flame">{emphasis}</span>
              {post}
            </>
          ) : (
            raw
          )}
        </motion.h1>

        <motion.p
          className="mt-s3 font-mono text-eyebrow uppercase text-fg-muted"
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
                  <span className="mx-1 text-flame" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
        </motion.p>

        <motion.div
          className="mt-s4 flex flex-col items-center gap-3 sm:flex-row"
          initial={rm ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            rm ? { duration: 0 } : { duration: 0.4, delay: 0.85, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <Link
            href="/contact"
            data-magnetic="true"
            className="inline-flex h-11 items-center gap-2 rounded-sharp bg-accent px-6 font-mono text-xs uppercase tracking-meta text-accent-fg transition-colors duration-fast hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {t('primaryCta')}
            <span aria-hidden>→</span>
          </Link>
          <Link
            href="/store"
            data-magnetic="true"
            className="inline-flex h-11 items-center gap-2 rounded-sharp border border-border-strong px-6 font-mono text-xs uppercase tracking-meta text-foreground transition-colors duration-fast hover:border-flame hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {t('secondaryCta')}
            <span aria-hidden>→</span>
          </Link>
        </motion.div>

        <motion.div
          initial={rm ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={rm ? { duration: 0 } : { duration: 0.4, delay: 1.0 }}
          className="mt-s5"
        >
          <MetaStrip
            items={[
              <span key="loc">London · EN · GB</span>,
              <span key="year">MMXXVI</span>,
              <span key="status" className="inline-flex items-center gap-2 text-fg-muted">
                <span aria-hidden className="inline-block h-1.5 w-1.5 bg-success" />
                {t('acceptingBriefs')}
              </span>,
            ]}
          />
        </motion.div>
      </Container>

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
