'use client'

import { motion, useReducedMotion } from 'framer-motion'

/**
 * Per-page transition. Critical Poka-Yoke: `initial={false}` so the SSR HTML
 * ships visible. Earlier `initial={{opacity:0}}` could leave the page invisible
 * forever if hydration failed (CSP block, slow font, anywhere a useEffect
 * couldn't run). With `initial={false}` the entry animation still plays for
 * subsequent navigations — only the very first SSR paint stays visible.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={false}
      animate={reduce ? undefined : { opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}
