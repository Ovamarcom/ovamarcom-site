import { Container } from '@/components/layout/Container'
import { buildMetadata } from '@/lib/seo'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  return buildMetadata({ title: slug, locale, path: `/store/${slug}` })
}

export default async function StoreProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return (
    <Container>
      <h1 className="py-24 text-4xl font-semibold">{slug}</h1>
    </Container>
  )
}
