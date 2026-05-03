import { useTranslations } from 'next-intl'
import { Underline } from '@/components/brand/Underline'
import { clients } from '@/data/clients'
import { Container } from '@/components/layout/Container'

export function TrustStrip() {
  const t = useTranslations('home.trust')

  return (
    <section id="trust" className="py-16">
      <Container>
        <p className="mb-10 text-center text-sm uppercase tracking-widest text-fg-subtle">
          {t('eyebrowPrefix')}{' '}
          <span className="relative inline-block">
            <Underline>{t('eyebrowHighlight')}</Underline>
          </span>
        </p>

        {/* TODO: REPLACE WITH SVG LOGOS */}
        <div className="grid grid-cols-4 gap-x-8 gap-y-6 sm:grid-cols-5 lg:grid-cols-6">
          {clients.map((client) => (
            <div key={client.name} className="flex items-center justify-center">
              {client.logoSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={client.logoSrc}
                  alt={client.name}
                  className="h-8 max-w-[100px] object-contain opacity-50 transition-opacity duration-200 hover:opacity-100"
                />
              ) : client.logoSvg ? (
                <span
                  className="opacity-50 transition-opacity duration-200 hover:opacity-100"
                  dangerouslySetInnerHTML={{ __html: client.logoSvg }}
                  aria-label={client.name}
                />
              ) : (
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-fg-muted transition-colors duration-200 hover:text-foreground">
                  {client.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
