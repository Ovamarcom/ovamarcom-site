import { useTranslations } from 'next-intl'
import { Container } from '@/components/layout/Container'

export default function HomePage() {
  const t = useTranslations('cta')

  return (
    <Container>
      <div className="flex min-h-[80vh] flex-col items-center justify-center py-24 text-center">
        <h1 className="text-5xl font-semibold tracking-tight text-foreground md:text-7xl">
          ovamarcom
          <span className="ms-1 inline-block size-3 rounded-full bg-accent" />
        </h1>
        <p className="mt-6 max-w-xl text-lg text-fg-muted">
          Building SaaS &amp; Web3 systems. Clean. Secure. Scalable.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="/contact"
            className="inline-flex h-11 items-center rounded-lg bg-accent px-6 font-medium text-accent-fg transition-colors duration-fast hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {t('primary')}
          </a>
          <a
            href="/store"
            className="inline-flex h-11 items-center rounded-lg border border-border px-6 font-medium text-foreground transition-colors duration-fast hover:bg-bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {t('secondary')}
          </a>
        </div>
      </div>
    </Container>
  )
}
