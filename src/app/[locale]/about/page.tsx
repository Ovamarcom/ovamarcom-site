import { getTranslations, setRequestLocale } from 'next-intl/server'
import { buildMetadata } from '@/lib/seo'
import { Container } from '@/components/layout/Container'
import { BrushDivider } from '@/components/brand/BrushDivider'
import { AboutHero } from '@/components/about/AboutHero'
import { MissionVision } from '@/components/about/MissionVision'
import { AboutStats } from '@/components/about/AboutStats'
import { WhyOvamarcom } from '@/components/about/WhyOvamarcom'
import { AboutClosingCta } from '@/components/about/AboutClosingCta'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'about.hero' })
  return buildMetadata({
    title: 'About',
    description: t('subhead'),
    locale,
    path: '/about',
  })
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <main id="main-content">
      <AboutHero />

      <Container>
        <div className="space-y-32 pb-32">
          <MissionVision />

          <BrushDivider className="opacity-20" />

          {/* TeamGrid (five team cards) removed: the roster, roles and bios
              could not be confirmed as the real team, and the "5 team members"
              figure went with it. Restore only with real names, roles and bios. */}

          <AboutStats />

          {/* ClientShowcase (19 client names) removed: no written permission on
              file. Restore from git history only for clients who agreed. */}

          <BrushDivider className="opacity-20" />

          <WhyOvamarcom />

          <AboutClosingCta />
        </div>
      </Container>
    </main>
  )
}
