import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Container } from './Container'
import { BRAND, COMPANY, CONTACT, CHANNELS } from '@/lib/constants'
import { Send, Mail, ExternalLink } from 'lucide-react'
import { Eyebrow } from '@/components/brand/Eyebrow'
import { Hairline } from '@/components/brand/Hairline'
import { MetaStrip } from '@/components/brand/MetaStrip'
import { Manifesto } from '@/components/brand/Manifesto'
import { RomanNumeral } from '@/components/brand/RomanNumeral'

/**
 * Footer — Doctrine rebuild.
 * Anatomy (top to bottom):
 *   1. Manifesto block      — full-bleed editorial headline with italic accent.
 *   2. Column grid          — Studio links · Company · Connect · Channels.
 *   3. Hairline             — marks structure, not margin.
 *   4. Meta baseline        — OVASTORE LTD · Co. No. · EN · GB · MMXXVI.
 *   5. Status + version     — systems-nominal indicator on the right.
 *   6. Giant wordmark band  — pinned watermark, fills the bottom edge.
 *
 * No emoji. No social-proof tiles. No "made with love". The signature is the silence.
 */
export function Footer() {
  const t = useTranslations('nav')
  const tf = useTranslations('footer')

  const year = new Date().getFullYear()

  const linkClass =
    'group inline-flex items-center gap-2 font-mono text-eyebrow uppercase text-fg-muted transition-colors duration-fast hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'

  return (
    <footer className="relative mt-s8 overflow-hidden border-t border-border bg-background">
      <Container>
        {/* 1 · Manifesto */}
        <div className="grid gap-s5 pt-s7 md:grid-cols-12">
          <div className="md:col-span-8">
            <Manifesto
              index="00"
              eyebrow={tf('manifesto')}
              pre={tf('manifestoPre')}
              emphasis={tf('manifestoEmphasis')}
              post={tf('manifestoPost')}
            >
              <p className="text-body-lg mt-s3 max-w-prose text-fg-muted">{BRAND.description}</p>
            </Manifesto>
          </div>
          <div className="md:col-span-4 md:flex md:items-end md:justify-end">
            <div className="hairline-y w-full py-s3 md:max-w-xs md:text-end">
              <Eyebrow index="OV—001">{tf('doctrine')}</Eyebrow>
              <p className="mt-2 font-mono text-meta uppercase text-fg-faint">
                {tf('doctrineLine')}
                <br />
                London · <RomanNumeral value={2026} className="text-fg-muted" />
              </p>
            </div>
          </div>
        </div>

        {/* 2 · Column grid */}
        <div className="grid gap-s5 py-s7 md:grid-cols-12">
          {/* Studio links */}
          <div className="md:col-span-3">
            <Eyebrow index="01">{tf('studio')}</Eyebrow>
            <nav aria-label="Footer studio" className="mt-s3">
              <ul className="flex flex-col gap-2">
                {[
                  { href: '/' as const, label: t('home') },
                  { href: '/services' as const, label: t('services') },
                  { href: '/store' as const, label: t('store') },
                  { href: '/about' as const, label: t('about') },
                  { href: '/contact' as const, label: t('contact') },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-mono text-eyebrow uppercase text-fg-muted transition-colors duration-fast hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Company */}
          <div className="md:col-span-3">
            <Eyebrow index="02">{tf('company')}</Eyebrow>
            <ul className="mt-s3 flex flex-col gap-2 font-mono text-meta uppercase text-fg-muted">
              <li>{COMPANY.name}</li>
              <li>No. {COMPANY.number}</li>
              <li>{COMPANY.location}</li>
            </ul>
            <ul className="mt-s3 flex flex-col gap-2">
              <li>
                <Link
                  href="/legal/privacy"
                  className="font-mono text-eyebrow uppercase text-fg-muted transition-colors duration-fast hover:text-flame"
                >
                  {tf('privacy')}
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/terms"
                  className="font-mono text-eyebrow uppercase text-fg-muted transition-colors duration-fast hover:text-flame"
                >
                  {tf('terms')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <Eyebrow index="03">{tf('connectLabel')}</Eyebrow>
            <ul className="mt-s3 flex flex-col gap-3">
              <li>
                <a
                  href={CONTACT.telegramCEO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <Send size={12} className="opacity-70 group-hover:opacity-100" aria-hidden />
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
                    size={12}
                    className="opacity-70 group-hover:opacity-100"
                    aria-hidden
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
                    size={12}
                    className="opacity-70 group-hover:opacity-100"
                    aria-hidden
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
                    size={12}
                    className="opacity-70 group-hover:opacity-100"
                    aria-hidden
                  />
                  GitHub
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                  <Mail size={12} className="opacity-70 group-hover:opacity-100" aria-hidden />
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Channels */}
          <div className="md:col-span-3">
            <Eyebrow index="04">{tf('channelsLabel')}</Eyebrow>
            <ul className="mt-s3 flex flex-col gap-3">
              <li>
                <a
                  href={CHANNELS.cryptoNews}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  OVA Crypto News
                  <ExternalLink size={12} className="opacity-60" aria-hidden />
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
                  <ExternalLink size={12} className="opacity-60" aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Hairline />

        {/* 4 · Meta baseline + status */}
        <div className="flex flex-wrap items-center justify-between gap-s3 py-s4">
          <MetaStrip
            items={[
              <span key="legal">{COMPANY.name.toUpperCase()}</span>,
              <span key="co">Co. No. {COMPANY.number}</span>,
              <span key="loc">EN · GB</span>,
              <RomanNumeral key="year" value={2026} />,
            ]}
            className="text-fg-faint"
          />
          <MetaStrip
            items={[
              <span key="status" className="inline-flex items-center gap-2 text-fg-muted">
                <span aria-hidden className="inline-block h-1.5 w-1.5 bg-success" />
                {tf('systemsNominal')}
              </span>,
              <span key="year-utc" className="text-fg-faint">
                {year}
              </span>,
              <a
                key="os"
                href="https://github.com/Ovamarcom"
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg-faint transition-colors hover:text-flame"
                title="Custom AI engineering OS"
              >
                {tf('builtWith')}
              </a>,
            ]}
          />
        </div>
      </Container>

      {/* 6 · Giant wordmark watermark — bleeds beyond the container by design */}
      <div
        aria-hidden="true"
        className="pointer-events-none -mb-[5%] flex items-end justify-center overflow-hidden"
      >
        <span className="ova-watermark">OVAMARCOM</span>
      </div>
    </footer>
  )
}
