'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { BRUSHSTROKE_PATHS } from '@/lib/brushstrokeAvatars'

interface BrushstrokeAvatarProps {
  name: string
  size?: number
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function BrushstrokeAvatar({ name, size = 80 }: BrushstrokeAvatarProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })
  const reducedMotion = useReducedMotion()
  const path = BRUSHSTROKE_PATHS[name] ?? BRUSHSTROKE_PATHS['Rama']

  return (
    <div ref={ref} className="relative" style={{ width: size, height: size }}>
      {/* Avatar circle */}
      <div
        className="flex items-center justify-center rounded-full border border-border bg-bg-elevated font-mono text-sm font-semibold text-fg-muted"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        {getInitials(name)}
      </div>

      {/* Brushstroke underline */}
      <svg
        className="absolute -bottom-3 -start-2 w-28 overflow-visible"
        viewBox="0 0 390 100"
        aria-hidden="true"
        style={{ width: size * 1.4 }}
      >
        <motion.path
          d={path}
          fill="none"
          stroke="#D74628"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            inView || reducedMotion
              ? { pathLength: 1, opacity: 0.7 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : { pathLength: { duration: 1.0, ease: 'easeInOut' }, opacity: { duration: 0.3 } }
          }
        />
      </svg>
    </div>
  )
}
