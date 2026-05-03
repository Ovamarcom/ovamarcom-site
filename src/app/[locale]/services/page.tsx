import { buildMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import { BrushDivider } from '@/components/brand/BrushDivider'
import { ServicesHero } from '@/components/sections/services/ServicesHero'
import { SaaSSection } from '@/components/sections/services/SaaSSection'
import { Web3Section } from '@/components/sections/services/Web3Section'
import { MVPSection } from '@/components/sections/services/MVPSection'
import { ServicesClosingCTA } from '@/components/sections/services/ServicesClosingCTA'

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
    <>
      <ServicesHero />
      <BrushDivider opacity={0.3} />
      <SaaSSection />
      <BrushDivider opacity={0.4} />
      <Web3Section />
      <BrushDivider opacity={0.5} />
      <MVPSection />
      <BrushDivider opacity={0.6} />
      <ServicesClosingCTA />
    </>
  )
}
