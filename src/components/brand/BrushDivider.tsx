'use client' // needs IntersectionObserver

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { cn } from '@/lib/utils'
import { durations, easings } from '@/lib/motion'

interface BrushDividerProps {
  className?: string
  color?: string
  opacity?: number
}

export function BrushDivider({
  className,
  color = 'rgba(215,70,40,0.5)',
  opacity,
}: BrushDividerProps) {
  const ref = useRef<SVGSVGElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <svg
      ref={ref}
      viewBox="0 0 800 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('w-full', className)}
      style={opacity !== undefined ? { opacity } : undefined}
      aria-hidden="true"
    >
      {/* Hand-drawn brush stroke path */}
      <motion.path
        d="M 4 12 C 60 6, 120 18, 200 10 C 280 2, 360 20, 450 12 C 540 4, 640 18, 720 10 C 760 6, 780 14, 796 12"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        style={{ pathLength: isInView ? 1 : 0 }}
        animate={{ pathLength: isInView ? 1 : 0 }}
        transition={{
          duration: durations.slow,
          ease: easings.outExpo,
          delay: 0.1,
        }}
      />
    </svg>
  )
}
