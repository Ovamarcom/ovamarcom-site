'use client'

import { useState } from 'react'
import { HeroIntro } from '@/components/HeroIntro'
import { Hero } from '@/components/sections/Hero'
import { TrustStrip } from '@/components/sections/TrustStrip'
import { WhatWeBuild } from '@/components/sections/WhatWeBuild'
import { Process } from '@/components/sections/Process'
import { WhyUs } from '@/components/sections/WhyUs'
import { Stats } from '@/components/sections/Stats'
import { Testimonial } from '@/components/sections/Testimonial'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { BrushDivider } from '@/components/brand/BrushDivider'

export function HomeShell() {
  const [introDone, setIntroDone] = useState(false)

  return (
    <>
      <HeroIntro onDone={() => setIntroDone(true)} />
      {introDone && (
        <>
          <Hero />
          <BrushDivider className="mx-auto max-w-2xl opacity-40" />
          <TrustStrip />
          <WhatWeBuild />
          <BrushDivider className="mx-auto max-w-2xl opacity-40" />
          <Process />
          <WhyUs />
          <BrushDivider className="mx-auto max-w-2xl opacity-40" />
          <Stats />
          <Testimonial />
          <BrushDivider className="mx-auto max-w-2xl opacity-40" />
          <FinalCTA />
        </>
      )}
    </>
  )
}
