import { Container } from '@/components/layout/Container'
import { ContactForm } from '@/components/forms/ContactForm'
import { buildMetadata } from '@/lib/seo'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return buildMetadata({ title: 'Contact', locale, path: '/contact' })
}

export default function ContactPage() {
  return (
    <Container>
      <div className="py-24">
        <h1 className="mb-4 text-4xl font-semibold">Start your project</h1>
        <p className="mb-12 max-w-xl text-lg text-fg-muted">
          Tell us about what you&apos;re building. We&apos;ll get back within 24 hours.
        </p>
        <div className="max-w-2xl">
          <ContactForm />
        </div>
      </div>
    </Container>
  )
}
