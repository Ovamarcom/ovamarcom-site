'use client' // needs keyboard events + state

import { useEffect, useState, useCallback } from 'react'
import { Command } from 'cmdk'
import { useRouter } from '@/i18n/navigation'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { scaleIn, fadeIn, durations, easings } from '@/lib/motion'
import { CONTACT } from '@/lib/constants'
import {
  Home,
  Briefcase,
  ShoppingBag,
  Info,
  Mail,
  Globe,
  ExternalLink,
  MessageCircle,
  Code2,
} from 'lucide-react'

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const router = useRouter()
  const locale = useLocale()
  const t = useTranslations('command')
  const tn = useTranslations('nav')

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
  }, [])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const navigate = (href: string) => {
    close()
    router.push(href as Parameters<typeof router.push>[0])
  }

  const switchLocale = (next: string) => {
    close()
    router.replace('/', { locale: next })
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-background/60 backdrop-blur-md"
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: durations.fast }}
            onClick={close}
          />

          {/* Panel */}
          <div className="relative flex items-start justify-center px-4 pt-24">
            <motion.div
              className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-bg-elevated shadow-2xl"
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ duration: durations.fast, ease: easings.outExpo }}
            >
              <Command
                label={t('placeholder')}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') close()
                }}
              >
                <div className="flex items-center border-b border-border px-4">
                  <Command.Input
                    value={query}
                    onValueChange={setQuery}
                    placeholder={t('placeholder')}
                    className="h-12 w-full bg-transparent text-sm text-foreground placeholder:text-fg-subtle focus:outline-none"
                  />
                </div>

                <Command.List className="max-h-80 overflow-y-auto p-2">
                  <Command.Empty className="px-4 py-8 text-center text-sm text-fg-subtle">
                    No results.
                  </Command.Empty>

                  <Command.Group
                    heading={t('pages')}
                    className="mb-2 px-2 py-1 text-xs font-medium text-fg-subtle"
                  >
                    {[
                      { href: '/', label: tn('home'), icon: Home },
                      { href: '/services', label: tn('services'), icon: Briefcase },
                      { href: '/store', label: tn('store'), icon: ShoppingBag },
                      { href: '/about', label: tn('about'), icon: Info },
                      { href: '/contact', label: tn('contact'), icon: Mail },
                    ].map(({ href, label, icon: Icon }) => (
                      <Command.Item
                        key={href}
                        value={label}
                        onSelect={() => navigate(href)}
                        className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm text-fg-muted transition-colors duration-fast aria-selected:bg-bg-hover aria-selected:text-foreground"
                      >
                        <Icon size={14} aria-hidden="true" className="text-fg-subtle" />
                        {label}
                      </Command.Item>
                    ))}
                  </Command.Group>

                  <Command.Group
                    heading={t('actions')}
                    className="mb-2 px-2 py-1 text-xs font-medium text-fg-subtle"
                  >
                    <Command.Item
                      value="Start project"
                      onSelect={() => navigate('/contact')}
                      className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm text-fg-muted transition-colors duration-fast aria-selected:bg-bg-hover aria-selected:text-foreground"
                    >
                      <Mail size={14} aria-hidden="true" className="text-fg-subtle" />
                      Start a project
                    </Command.Item>
                    {(['en', 'es', 'ar'] as const).map((loc) => (
                      <Command.Item
                        key={loc}
                        value={`Switch to ${loc}`}
                        onSelect={() => switchLocale(loc)}
                        className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors duration-fast aria-selected:bg-bg-hover aria-selected:text-foreground ${locale === loc ? 'text-accent' : 'text-fg-muted'}`}
                      >
                        <Globe size={14} aria-hidden="true" className="text-fg-subtle" />
                        {loc.toUpperCase()}
                      </Command.Item>
                    ))}
                  </Command.Group>

                  <Command.Group
                    heading={t('external')}
                    className="px-2 py-1 text-xs font-medium text-fg-subtle"
                  >
                    {[
                      { href: CONTACT.twitter, label: 'Twitter / X', icon: ExternalLink },
                      { href: CONTACT.telegramCEO, label: 'Telegram', icon: MessageCircle },
                      { href: CONTACT.github, label: 'GitHub', icon: Code2 },
                    ].map(({ href, label, icon: Icon }) => (
                      <Command.Item
                        key={href}
                        value={label}
                        onSelect={() => {
                          close()
                          window.open(href, '_blank', 'noopener,noreferrer')
                        }}
                        className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm text-fg-muted transition-colors duration-fast aria-selected:bg-bg-hover aria-selected:text-foreground"
                      >
                        <Icon size={14} aria-hidden="true" className="text-fg-subtle" />
                        {label}
                        <ExternalLink
                          size={12}
                          aria-hidden="true"
                          className="ms-auto text-fg-subtle"
                        />
                      </Command.Item>
                    ))}
                  </Command.Group>
                </Command.List>
              </Command>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
