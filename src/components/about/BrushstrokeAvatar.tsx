'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { BRUSHSTROKE_DEFS, FALLBACK_BRUSHSTROKE } from '@/lib/brushstrokeAvatars'

interface BrushstrokeAvatarProps {
  name: string
  /** Width in px. Height auto-scales to maintain viewBox ratio (100/160 ≈ 62.5%). */
  width?: number
}

export function BrushstrokeAvatar({ name, width = 160 }: BrushstrokeAvatarProps) {
  const ref = useRef<SVGSVGElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })
  const reducedMotion = useReducedMotion()

  const def = BRUSHSTROKE_DEFS[name] ?? FALLBACK_BRUSHSTROKE

  return (
    <svg
      ref={ref}
      viewBox="0 0 160 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width, height: 'auto' }}
      aria-hidden="true"
      role="img"
    >
      {def.paths.map((path, i) => (
        <motion.path
          key={i}
          d={path.d}
          stroke="#D74628"
          strokeWidth={path.strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={path.opacity}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            inView || reducedMotion
              ? { pathLength: 1, opacity: path.opacity }
              : { pathLength: 0, opacity: 0 }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : {
                  pathLength: {
                    duration: 0.9 + i * 0.2,
                    delay: i * 0.25,
                    ease: [0.16, 1, 0.3, 1],
                  },
                  opacity: { duration: 0.2, delay: i * 0.25 },
                }
          }
        />
      ))}
    </svg>
  )
}
