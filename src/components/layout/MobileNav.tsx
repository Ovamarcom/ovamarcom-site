'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Wordmark } from '@/components/brand/Wordmark'
import { CONTACT, COMPANY } from '@/lib/constants'
import { X } from 'lucide-react'
import { durations, easings } from '@/lib/motion'

interface MobileNavProps {
  open: boolean
  onClose: () => void
  links: { href: string; label: string }[]
}

/**
 * Mobile navigation — full-screen overlay, Doctrine treatment.
 *   • Slides in from the inline-end, takes the full viewport
 *   • Type scale: Syne 32px (large enough for thumb tap)
 *   • Stagger reveal on links (40ms between)
 *   • Meta strip at bottom — EN · GB · MMXXVI + contact email
 *   • Closes on Escape, swipe-down gesture, or backdrop click (handled by overlay)
 *   • Locks body scroll while open (Poka-Yoke against background scroll bleed)
 */
export function MobileNav({ open, onClose, links }: MobileNavProps) {
  const t = useTranslations('common')

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 flex flex-col bg-background"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: durations.fast, ease: easings.outExpo }}
        >
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <Wordmark />
            <button
              onClick={onClose}
              aria-label={t('closeMenu')}
              className="flex h-11 w-11 items-center justify-center rounded-sharp text-fg-muted transition-colors duration-fast hover:bg-bg-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X size={20} aria-hidden />
            </button>
          </div>
          <nav
            className="flex flex-1 flex-col justify-center gap-s2 px-6 pb-s7"
            aria-label="Mobile navigation"
          >
            {links.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 + i * 0.04, ease: easings.outExpo }}
              >
                <Link
                  href={link.href as Parameters<typeof Link>[0]['href']}
                  onClick={onClose}
                  className="text-h4 block min-h-[44px] py-2 font-display font-bold tracking-tightest text-foreground transition-colors duration-fast hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>
          <div className="border-t border-border px-6 py-s3">
            <p className="font-mono text-eyebrow uppercase text-fg-faint">
              {'// EN · GB · MMXXVI'}
            </p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="mt-2 block font-mono text-eyebrow uppercase text-fg-muted hover:text-flame"
            >
              {CONTACT.email}
            </a>
            <p className="mt-3 font-mono text-meta uppercase text-fg-faint">
              {COMPANY.name} · No. {COMPANY.number}
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
