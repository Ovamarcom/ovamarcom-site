import { ArrowRight } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { Container } from '@/components/layout/Container'

export async function ServicesClosingCTA() {
  const tl = await getTranslations('services.labels')

  return (
    <section className="border-t border-border py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-6 font-mono text-xs uppercase tracking-widest text-accent">
            {tl('stillUndecided')}
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            {tl('closingTitle1')}
            <br />
            {tl('closingTitle2')}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-fg-muted">{tl('closingSub')}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-medium text-white transition-colors hover:bg-accent-hover"
            >
              {tl('talkToUs')}
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/store"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-medium text-foreground transition-colors hover:bg-bg-hover"
            >
              {tl('viewPackages')}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
