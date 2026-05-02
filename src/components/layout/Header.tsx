'use client' // uses scroll state + mobile nav state

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Wordmark } from '@/components/brand/Wordmark'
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
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinks = [
    { href: '/services' as const, label: t('services') },
    { href: '/store' as const, label: t('store') },
    { href: '/about' as const, label: t('about') },
    { href: '/contact' as const, label: t('contact') },
  ]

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
              <Wordmark />
            </Link>

            <nav aria-label={t('home')} className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-fg-muted transition-colors duration-fast hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {link.label}
                </Link>
              ))}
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
