import { Container } from '@/components/layout/Container'
import { buildMetadata } from '@/lib/seo'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return buildMetadata({ title: 'Services', locale, path: '/services' })
}

export default function ServicesPage() {
  return (
    <Container>
      <h1 className="py-24 text-4xl font-semibold">Services</h1>
    </Container>
  )
}
