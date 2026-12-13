import { getTranslations, setRequestLocale } from 'next-intl/server'
import { buildMetadata } from '@/lib/seo'
import { Container } from '@/components/layout/Container'
import { BrushDivider } from '@/components/brand/BrushDivider'
import { StoreHero } from '@/components/store/StoreHero'
import { QuoteBanner } from '@/components/store/QuoteBanner'
import { DappLaunchKit } from '@/components/store/packages/DappLaunchKit'
import { SmartContractReview } from '@/components/store/packages/SmartContractReview'
import { MvpSprint } from '@/components/store/packages/MvpSprint'
import { BuildAiAgent } from '@/components/store/packages/BuildAiAgent'
import { PackageComparison } from '@/components/store/PackageComparison'
import { StoreFaq } from '@/components/store/StoreFaq'
import { StoreClosingCta } from '@/components/store/StoreClosingCta'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'store.hero' })
  return buildMetadata({
    title: 'Store',
    description: t('subhead'),
    locale,
    path: '/store',
  })
}

export default async function StorePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <main id="main-content">
      <StoreHero />

      <Container>
        {/* #packages wraps the banner too, so the hero's "See packages" jump
            lands on it rather than scrolling past it. */}
        <div id="packages" className="scroll-mt-24 pb-24">
          <QuoteBanner className="mb-16 md:mb-20" />

          <div className="space-y-32">
            <DappLaunchKit />

            <BrushDivider className="opacity-20" />

            <SmartContractReview />

            <BrushDivider className="opacity-20" />

            <MvpSprint />

            <BrushDivider className="opacity-20" />

            <BuildAiAgent />

            <BrushDivider className="opacity-30" />

            <PackageComparison />

            <StoreFaq />

            <StoreClosingCta />
          </div>
        </div>
      </Container>
    </main>
  )
}
