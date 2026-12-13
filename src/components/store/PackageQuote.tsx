'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { fadeUp, defaultTransition } from '@/lib/motion'

/**
 * Takes the slot the package price used to occupy: a "Request a quote" CTA,
 * the delivery time, and the fixed-scope note beneath it. Prices are confirmed
 * per quote and never listed on the site.
 */
export function PackageQuote({
  slug,
  deliveryDays,
  inView,
  reducedMotion,
}: {
  slug: string
  deliveryDays: string
  inView: boolean
  reducedMotion: boolean
}) {
  const t = useTranslations('store.quote')

  return (
    <motion.div
      className="flex flex-wrap items-center gap-x-6 gap-y-4"
      initial={reducedMotion ? false : 'hidden'}
      animate={inView ? 'visible' : 'hidden'}
      variants={reducedMotion ? {} : fadeUp}
      transition={{ ...defaultTransition, delay: 0.08 }}
    >
      <Link
        href={`/contact?package=${slug}`}
        className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-accent-fg transition-colors duration-fast hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {t('cta')}
        <ArrowRight
          size={15}
          className="transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
      <div>
        <p className="font-mono text-sm text-foreground">{deliveryDays}</p>
        <p className="mt-1 text-xs text-fg-subtle">{t('note')}</p>
      </div>
    </motion.div>
  )
}
