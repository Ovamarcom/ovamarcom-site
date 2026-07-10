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
  return buildMetadata({ title: 'Privacy Policy', locale, path: '/legal/privacy' })
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  return (
    <Container>
      <h1 className="py-24 text-4xl font-semibold">Privacy Policy</h1>
    </Container>
  )
}
