import { Hero } from '@/components/sections/Hero'
import { TrustStrip } from '@/components/sections/TrustStrip'
import { WhatWeBuild } from '@/components/sections/WhatWeBuild'
import { Process } from '@/components/sections/Process'
import { WhyUs } from '@/components/sections/WhyUs'
import { Stats } from '@/components/sections/Stats'
import { Testimonial } from '@/components/sections/Testimonial'
import { FinalCTA } from '@/components/sections/FinalCTA'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <WhatWeBuild />
      <Process />
      <WhyUs />
      <Stats />
      <Testimonial />
      <FinalCTA />
    </main>
  )
}
