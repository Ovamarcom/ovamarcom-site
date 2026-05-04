import { useTranslations } from 'next-intl'
import { Send, Mail, ExternalLink } from 'lucide-react'
import { CONTACT, CHANNELS } from '@/lib/constants'

export function DirectChannels() {
  const t = useTranslations('contact.channels')

  const linkClass =
    'group flex items-start gap-3 rounded-lg border border-border/50 bg-bg-elevated/30 px-4 py-4 text-sm transition-colors hover:border-border hover:bg-bg-elevated'

  return (
    <aside aria-label={t('heading')} className="space-y-8">
      <div>
        <p className="mb-5 font-mono text-xs uppercase tracking-widest text-fg-subtle">
          {t('heading')}
        </p>

        <div className="space-y-3">
          <a
            href={CONTACT.telegramCEO}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            <Send size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="font-medium">{t('telegram')}</p>
              <p className="mt-0.5 font-mono text-xs text-fg-muted">{t('telegramHandle')}</p>
            </div>
          </a>

          <a href={`mailto:${CONTACT.email}`} className={linkClass}>
            <Mail size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="font-medium">{t('email')}</p>
              <p className="mt-0.5 font-mono text-xs text-fg-muted">{CONTACT.email}</p>
              <p className="mt-0.5 text-xs text-fg-subtle">{t('emailNote')}</p>
            </div>
          </a>
        </div>
      </div>

      <div>
        <p className="mb-5 font-mono text-xs uppercase tracking-widest text-fg-subtle">
          {t('communityHeading')}
        </p>

        <div className="space-y-3">
          <a
            href={CHANNELS.cryptoNews}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            <ExternalLink size={16} className="mt-0.5 shrink-0 text-fg-muted" aria-hidden="true" />
            <div>
              <p className="font-medium">{t('cryptoNews')}</p>
              <p className="mt-0.5 font-mono text-xs text-fg-muted">t.me/ovacrypto</p>
            </div>
          </a>

          <a href={CHANNELS.signal} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <ExternalLink size={16} className="mt-0.5 shrink-0 text-fg-muted" aria-hidden="true" />
            <div>
              <p className="font-medium">{t('signal')}</p>
              <p className="mt-0.5 font-mono text-xs text-fg-muted">t.me/ovasignal</p>
            </div>
          </a>
        </div>
      </div>

      {/* Social row */}
      <div className="flex flex-wrap gap-3 border-t border-border pt-6">
        {[
          { href: CONTACT.twitter, label: 'Twitter / X' },
          { href: CONTACT.linkedin, label: 'LinkedIn' },
          { href: CONTACT.github, label: 'GitHub' },
        ].map(({ href, label }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded border border-border px-3 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-foreground/30 hover:text-foreground"
          >
            {label}
            <ExternalLink size={10} aria-hidden="true" />
          </a>
        ))}
      </div>
    </aside>
  )
}
