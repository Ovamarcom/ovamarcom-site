import { useTranslations } from 'next-intl'
import { Underline } from '@/components/brand/Underline'
import { clients } from '@/data/clients'
import { Container } from '@/components/layout/Container'

export function TrustStrip() {
  const t = useTranslations('home.trust')
  const displayedClients = clients.slice(0, 8)

  return (
    <section id="trust" className="py-16">
      <Container>
        <p className="mb-10 text-center text-sm uppercase tracking-widest text-fg-subtle">
          {t('eyebrowPrefix')}{' '}
          <span className="relative inline-block">
            <Underline>{t('eyebrowHighlight')}</Underline>
          </span>
        </p>

        {/* TODO: REPLACE WITH SVG LOGOS — see public/logos/ */}
        <div
          className="grid grid-cols-4 gap-3"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          }}
        >
          {displayedClients.map((client) => (
            <div
              key={client.name}
              className="flex items-center justify-center rounded-md border border-border px-4 py-3 text-center text-sm font-medium tracking-wide text-fg-muted transition-all hover:border-accent/40 hover:text-foreground"
            >
              {client.logoSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={client.logoSrc}
                  alt={client.name}
                  className="h-8 max-w-[100px] object-contain"
                />
              ) : client.logoSvg ? (
                <span
                  dangerouslySetInnerHTML={{ __html: client.logoSvg }}
                  aria-label={client.name}
                />
              ) : (
                client.name
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
