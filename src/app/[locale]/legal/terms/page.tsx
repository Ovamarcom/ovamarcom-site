import { setRequestLocale } from 'next-intl/server'
import { Container } from '@/components/layout/Container'
import { buildMetadata } from '@/lib/seo'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return buildMetadata({ title: 'Terms of Service', locale, path: '/legal/terms' })
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  return (
    <Container>
      <h1 className="py-24 text-4xl font-semibold">Terms of Service</h1>
    </Container>
  )
}
