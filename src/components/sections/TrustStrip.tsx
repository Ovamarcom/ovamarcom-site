'use client'

import { useTranslations } from 'next-intl'
import { Container } from '@/components/layout/Container'

const CLIENTS = [
  'LBANK',
  'BTTC',
  'Solidproof',
  'PALM PAY',
  'Trust AI',
  'DTC Group',
  'Cadillacs',
  'Crystal Case',
  'WTE',
  'UMMA Life',
  'Branaverse',
  'Meta3',
  'Richbook',
  'Fox Europe',
  'MATAR',
  'MOKA',
  'GILF',
  'CLS',
  'Uptrend',
] as const

export function TrustStrip() {
  const t = useTranslations('trustStrip')

  return (
    <section className="overflow-hidden py-16 md:py-20" aria-label={t('label')}>
      <Container>
        <h2 className="mb-12 text-center font-mono text-xs uppercase tracking-widest text-fg-muted md:text-sm">
          {t('label')}
        </h2>
      </Container>

      <div
        className="relative w-full overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <div className="animate-marquee flex gap-12 whitespace-nowrap py-4 hover:[animation-play-state:paused] md:gap-16">
          {[...CLIENTS, ...CLIENTS].map((client, i) => (
            <span
              key={i}
              className="shrink-0 font-mono text-base tracking-wide text-fg-muted transition-colors hover:text-foreground md:text-lg"
              aria-hidden={i >= CLIENTS.length}
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
