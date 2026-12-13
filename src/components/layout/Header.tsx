'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { Link } from '@/i18n/navigation'
import { Logo } from '@/components/brand/Logo'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MobileNav } from './MobileNav'
import { Container } from './Container'
import { useScrolled } from '@/hooks/useScrolled'
import { cn } from '@/lib/utils'
import { Menu } from 'lucide-react'

export function Header() {
  const t = useTranslations('nav')
  const tc = useTranslations('common')
  const scrolled = useScrolled()
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinks = [
    { href: '/' as const, label: t('home') },
    { href: '/services' as const, label: t('services') },
    { href: '/store' as const, label: t('store') },
    { href: '/about' as const, label: t('about') },
    { href: '/contact' as const, label: t('contact') },
  ]

  function isActive(href: string) {
    // Strip locale prefix (/en, /es, /ar) then compare. Note: the static export
    // serves the default locale at /en/ (no middleware to drop the prefix), so
    // `en` must be stripped too — otherwise nothing is ever active on EN pages.
    const stripped = pathname.replace(/^\/(en|es|ar)/, '') || '/'
    if (href === '/') return stripped === '/'
    return stripped.startsWith(href)
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-base',
          scrolled ? 'border-b border-border bg-background/80 backdrop-blur-md' : 'bg-transparent',
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between">
            <Link
              href="/"
              aria-label="Ovamarcom home"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Logo size="sm" priority />
            </Link>

            <nav aria-label={t('home')} className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => {
                const active = isActive(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative text-sm font-medium transition-colors duration-fast',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                      active ? 'text-foreground' : 'text-fg-muted hover:text-foreground',
                    )}
                  >
                    {link.label}
                    {/* Vermilion active underline */}
                    {active && (
                      <span
                        className="absolute inset-x-0 -bottom-1 h-px bg-accent"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                )
              })}
            </nav>

            <div className="flex items-center gap-4">
              <LanguageSwitcher />
              <button
                className="flex size-9 items-center justify-center rounded-md border border-border text-fg-muted transition-colors duration-fast hover:bg-bg-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label={tc('openMenu')}
              >
                <Menu size={18} />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} links={navLinks} />
    </>
  )
}
