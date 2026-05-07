import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Logo } from '@/components/brand/Logo'
import { Container } from './Container'
import { BRAND, COMPANY, CONTACT, CHANNELS } from '@/lib/constants'
import { Send, Mail, ExternalLink } from 'lucide-react'

export function Footer() {
  const t = useTranslations('nav')
  const tf = useTranslations('footer')

  const year = new Date().getFullYear()

  const linkClass =
    'group flex items-center gap-2 text-sm text-fg-muted transition-colors duration-fast hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'

  return (
    <footer className="border-t border-border bg-background">
      <Container>
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="flex flex-col gap-4">
            <Logo size="sm" />
            <p className="text-sm text-fg-muted">{BRAND.tagline}.</p>
            <p className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
              {BRAND.subTagline}
            </p>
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
                      className="block py-1 text-sm text-fg-muted transition-colors duration-fast hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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

          {/* Connect + Channels */}
          <div className="space-y-8">
            {/* Connect group */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-fg-subtle">
                {tf('connectLabel')}
              </p>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href={CONTACT.telegramCEO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <Send
                      size={14}
                      className="opacity-70 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    Telegram
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <ExternalLink
                      size={14}
                      className="opacity-70 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    Twitter / X
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <ExternalLink
                      size={14}
                      className="opacity-70 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <ExternalLink
                      size={14}
                      className="opacity-70 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                    <Mail
                      size={14}
                      className="opacity-70 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    {CONTACT.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Channels sub-group */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-fg-subtle">
                {tf('channelsLabel')}
              </p>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href={CHANNELS.cryptoNews}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    OVA Crypto News
                    <ExternalLink size={12} className="opacity-60" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={CHANNELS.signal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    OVA Signal
                    <ExternalLink size={12} className="opacity-60" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 border-t border-border py-6">
          <p className="text-center text-sm text-fg-subtle">
            © {year} {COMPANY.name} · Co. No. {COMPANY.number} · {COMPANY.location.split(',')[0]}.{' '}
            {tf('rights')}
          </p>
          <a
            href="https://github.com/Ovamarcom"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-xs text-foreground/40 transition-colors hover:text-foreground/70"
            title="Custom AI engineering OS"
          >
            <span
              className="inline-block size-1.5 animate-pulse rounded-full"
              style={{ backgroundColor: 'var(--vermilion)' }}
              aria-hidden="true"
            />
            BUILT WITH OS MANIFEST
          </a>
        </div>
      </Container>
    </footer>
  )
}
