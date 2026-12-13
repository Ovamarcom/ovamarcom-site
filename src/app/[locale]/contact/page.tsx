import { getTranslations, setRequestLocale } from 'next-intl/server'
import { buildMetadata } from '@/lib/seo'
import { Container } from '@/components/layout/Container'
import { ContactHero } from '@/components/contact/ContactHero'
import { ContactForm } from '@/components/contact/ContactForm'
import { ContactMethods } from '@/components/forms/ContactMethods'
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
        {/* Web3Forms contact form — posts straight from the browser, no server
            runtime needed, so it works with the static export. */}
        <section aria-labelledby="contact-form-heading" className="pb-20 md:pb-28">
          <div className="max-w-3xl">
            <ContactForm />
          </div>
        </section>
        <ContactMethods />
      </Container>
    </main>
  )
}
