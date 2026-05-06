'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { ChevronDown } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useScrolled } from '@/hooks/useScrolled'
import { Logo } from '@/components/brand/Logo'
import { AmbientCodeFlow } from '@/components/hero/AmbientCodeFlow'

export function Hero() {
  const t = useTranslations('home.hero')
  const reducedMotion = useReducedMotion()
  const scrolled = useScrolled(10)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const rm = reducedMotion

  return (
    <section
      id="hero"
      className="hero-grid-bg relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden pt-24 text-center"
    >
      {/* Ambient code river */}
      <AmbientCodeFlow />

      <div className="relative z-10 mx-auto max-w-4xl px-6">
        {/* Logo reveal */}
        <motion.div
          className="mb-8 flex justify-center"
          initial={rm ? false : { opacity: 0, scale: 0.92, filter: 'blur(6px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={rm ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Logo size="xl" priority />
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-5xl font-semibold tracking-tight text-foreground md:text-7xl"
          initial={rm ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            rm ? { duration: 0 } : { duration: 0.4, delay: 0.5, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {t('headline')}
        </motion.h1>

        {/* Subhead — mono */}
        <motion.p
          className="mt-4 font-mono text-sm uppercase tracking-[0.08em] text-fg-muted"
          initial={rm ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={rm ? { duration: 0 } : { duration: 0.3, delay: 0.7 }}
        >
          {t('subhead')
            .split(' · ')
            .map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && <span className="text-accent"> · </span>}
              </span>
            ))}
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={rm ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={rm ? { duration: 0 } : { duration: 0.3, delay: 0.9 }}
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
      </div>

      {/* Scroll cue */}
      <AnimatePresence>
        {mounted && !scrolled && (
          <motion.div
            className="absolute bottom-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 6, 0] }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.4, delay: 1.4 },
              y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 1.4 },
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
