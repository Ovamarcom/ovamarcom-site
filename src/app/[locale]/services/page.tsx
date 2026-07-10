import { buildMetadata } from '@/lib/seo'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { BrushDivider } from '@/components/brand/BrushDivider'
import { ServicesHero } from '@/components/sections/services/ServicesHero'
import { CategoryHeader } from '@/components/sections/services/CategoryHeader'
import { SmartContractSection } from '@/components/sections/services/SmartContractSection'
import { DappSection } from '@/components/sections/services/DappSection'
import { SaasProductSection } from '@/components/sections/services/SaasProductSection'
import { MvpLaunchSection } from '@/components/sections/services/MvpLaunchSection'
import { UiuxSection } from '@/components/sections/services/UiuxSection'
import { MobileSection } from '@/components/sections/services/MobileSection'
import { ServicesClosingCTA } from '@/components/sections/services/ServicesClosingCTA'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  return buildMetadata({
    title: 'Services',
    locale,
    path: '/services',
    description:
      'Smart contracts, dApps, SaaS products, MVPs, UI/UX, and mobile apps. Six disciplines, one studio.',
  })
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const tl = await getTranslations('services.labels')

  return (
    <>
      <ServicesHero />
      <BrushDivider opacity={0.2} />
      <CategoryHeader label="WEB3" tagline={tl('categoryWeb3Tagline')} count="01–02" />
      <SmartContractSection />
      <BrushDivider opacity={0.3} />
      <DappSection />
      <BrushDivider opacity={0.4} />
      <CategoryHeader label="SAAS" tagline={tl('categorySaasTagline')} count="03–04" />
      <SaasProductSection />
      <BrushDivider opacity={0.5} />
      <MvpLaunchSection />
      <BrushDivider opacity={0.55} />
      <CategoryHeader label="IT SERVICES" tagline={tl('categoryItTagline')} count="05–06" />
      <UiuxSection />
      <BrushDivider opacity={0.6} />
      <MobileSection />
      <BrushDivider opacity={0.65} />
      <ServicesClosingCTA />
    </>
  )
}
