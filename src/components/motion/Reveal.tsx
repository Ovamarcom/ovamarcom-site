'use client'

import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

type AsTag = 'div' | 'span' | 'section' | 'article' | 'li' | 'p' | 'h1' | 'h2' | 'h3'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: AsTag
}

const COMP = {
  div: motion.div,
  span: motion.span,
  section: motion.section,
  article: motion.article,
  li: motion.li,
  p: motion.p,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
} as const

const variants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

/**
 * Server-friendly reveal island. Lets a server component embed scroll-triggered
 * motion without converting the entire ancestor tree to `'use client'`.
 */
export function Reveal({ children, delay = 0, y = 24, className, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion()
  const C = COMP[as]
  return (
    <C
      initial={reduce ? false : 'hidden'}
      whileInView={reduce ? undefined : 'visible'}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}
      variants={{ ...variants, hidden: { opacity: 0, y } }}
      className={className}
    >
      {children}
    </C>
  )
}
