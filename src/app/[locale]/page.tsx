import { setRequestLocale } from 'next-intl/server'
import { Hero } from '@/components/sections/Hero'
import { WhatWeBuild } from '@/components/sections/WhatWeBuild'
import { Process } from '@/components/sections/Process'
import { WhyUs } from '@/components/sections/WhyUs'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { BrushDivider } from '@/components/brand/BrushDivider'

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <Hero />
      <BrushDivider className="mx-auto max-w-2xl opacity-40" />
      {/* TrustStrip (client-name marquee) and Stats (project / client
          / year counters) removed: no written permission or proof on file. Restore
          from git history only for names/figures that can be backed up. */}
      <WhatWeBuild />
      <BrushDivider className="mx-auto max-w-2xl opacity-40" />
      <Process />
      <WhyUs />
      <BrushDivider className="mx-auto max-w-2xl opacity-40" />
      {/* Testimonial (four named client quotes) removed: the quotes could not be
          attributed to the agency with the author's permission on file. Restore
          from git history only for quotes that can be backed up. */}
      <FinalCTA />
    </>
  )
}
