'use client' // needs IntersectionObserver

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { cn } from '@/lib/utils'
import { durations, easings } from '@/lib/motion'

interface UnderlineProps {
  children: React.ReactNode
  className?: string
  color?: string
}

export function Underline({ children, className, color = '#D74628' }: UnderlineProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <span ref={ref} className={cn('relative inline-block', className)}>
      {children}
      <motion.svg
        viewBox="0 0 200 8"
        className="absolute -bottom-1 start-0 w-full"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M 2 5 C 40 2, 80 7, 120 4 C 160 1, 180 6, 198 5"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          animate={{ pathLength: isInView ? 1 : 0 }}
          transition={{
            duration: durations.base,
            ease: easings.outExpo,
            delay: 0.2,
          }}
        />
      </motion.svg>
    </span>
  )
}
