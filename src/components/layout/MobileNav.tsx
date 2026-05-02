'use client' // needs animation + state

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Wordmark } from '@/components/brand/Wordmark'
import { X } from 'lucide-react'
import { fadeIn, durations, easings } from '@/lib/motion'

interface MobileNavProps {
  open: boolean
  onClose: () => void
  links: { href: string; label: string }[]
}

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
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-background/80 backdrop-blur-md"
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: durations.fast }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-y-0 end-0 z-50 flex w-72 flex-col bg-bg-elevated"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: durations.base, ease: easings.outExpo }}
          >
            <div className="flex items-center justify-between border-b border-border p-4">
              <Wordmark size="sm" />
              <button
                onClick={onClose}
                aria-label={t('closeMenu')}
                className="flex size-9 items-center justify-center rounded-md text-fg-muted transition-colors duration-fast hover:bg-bg-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-col gap-1 p-4" aria-label="Mobile navigation">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href as Parameters<typeof Link>[0]['href']}
                  onClick={onClose}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-fg-muted transition-colors duration-fast hover:bg-bg-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
