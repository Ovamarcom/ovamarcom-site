import { getTranslations, setRequestLocale } from 'next-intl/server'
import { buildMetadata } from '@/lib/seo'
import { Container } from '@/components/layout/Container'
import { ContactHero } from '@/components/contact/ContactHero'
import { DirectChannels } from '@/components/contact/DirectChannels'
import { ContactForm } from '@/components/forms/ContactForm'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'contact.hero' })
  return buildMetadata({
    title: 'Contact',
    description: t('subhead'),
    locale,
    path: '/contact',
  })
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <main id="main-content">
      <Container>
        <ContactHero />

        <div className="grid gap-16 pb-32 md:grid-cols-[1fr_380px] md:gap-24 lg:grid-cols-[1fr_420px]">
          {/* Left: form */}
          <section aria-labelledby="form-heading">
            <p
              id="form-heading"
              className="mb-8 font-mono text-xs uppercase tracking-widest text-fg-subtle"
            >
              Send a message
            </p>
            <ContactForm />
          </section>

          {/* Right: direct channels */}
          <DirectChannels />
        </div>
      </Container>
    </main>
  )
}
