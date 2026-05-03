import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { SymbolMark } from '@/components/brand/SymbolMark'
import { Container } from './Container'
import { BRAND, COMPANY, CONTACT } from '@/lib/constants'
import { ExternalLink, MessageCircle, Code2 } from 'lucide-react'

export function Footer() {
  const t = useTranslations('nav')
  const tf = useTranslations('footer')

  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-4">
          {/* Brand column */}
          <div className="flex flex-col gap-4">
            <SymbolMark size={40} />
            <p className="text-sm text-fg-muted">{BRAND.tagline}.</p>
            <p className="text-sm text-fg-muted">{BRAND.subTagline}</p>
          </div>

          {/* Pages */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-fg-subtle">
              {t('home')}
            </p>
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-2">
                {[
                  { href: '/services' as const, label: t('services') },
                  { href: '/store' as const, label: t('store') },
                  { href: '/about' as const, label: t('about') },
                  { href: '/contact' as const, label: t('contact') },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-fg-muted transition-colors duration-fast hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-fg-subtle">
              {tf('company')}
            </p>
            <ul className="flex flex-col gap-2 text-sm text-fg-muted">
              <li>{COMPANY.name}</li>
              <li>No. {COMPANY.number}</li>
              <li>{COMPANY.location}</li>
            </ul>
            <div className="mt-2 flex flex-col gap-2">
              <Link
                href="/legal/privacy"
                className="text-sm text-fg-muted transition-colors duration-fast hover:text-foreground"
              >
                Privacy
              </Link>
              <Link
                href="/legal/terms"
                className="text-sm text-fg-muted transition-colors duration-fast hover:text-foreground"
              >
                Terms
              </Link>
            </div>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-fg-subtle">
              Connect
            </p>
            <ul className="flex flex-col gap-3">
              {[
                { href: CONTACT.twitter, label: 'Twitter / X', icon: ExternalLink },
                { href: CONTACT.telegram, label: 'Telegram', icon: MessageCircle },
                { href: CONTACT.github, label: 'GitHub', icon: Code2 },
                { href: CONTACT.linkedin, label: 'LinkedIn', icon: Code2 },
              ].map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-fg-muted transition-colors duration-fast hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Icon size={14} aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border py-6">
          <p className="text-center text-sm text-fg-subtle">
            © {year} {COMPANY.name}. {tf('rights')}
          </p>
        </div>
      </Container>
    </footer>
  )
}
