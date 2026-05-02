import { Container } from '@/components/layout/Container'
import { buildMetadata } from '@/lib/seo'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return buildMetadata({ title: 'About', locale, path: '/about' })
}

export default function AboutPage() {
  return (
    <Container>
      <h1 className="py-24 text-4xl font-semibold">About</h1>
    </Container>
  )
}
