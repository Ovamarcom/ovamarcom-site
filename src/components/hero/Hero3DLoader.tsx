'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const Hero3D = dynamic(() => import('./Hero3D'), {
  ssr: false,
  loading: () => null,
})

/**
 * Mounts the 3D Hero engine only when:
 *   • viewport >= 1024px (lg breakpoint)
 *   • user does not prefer reduced motion
 *   • pointer is fine (no touch-primary devices)
 *
 * On every other device the SVG hero mark behind it carries the visual on
 * its own. This is intentional — 3D is a luxury upgrade, never a dependency.
 */
export function Hero3DLoader() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const big = window.matchMedia('(min-width: 1024px)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEnabled(big && fine && !reduce)
  }, [])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-70 mix-blend-screen"
    >
      <Hero3D />
    </div>
  )
}
