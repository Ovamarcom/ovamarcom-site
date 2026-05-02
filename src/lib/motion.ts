import type { Variants, Transition } from 'framer-motion'

export const easings = {
  outExpo: [0.16, 1, 0.3, 1] as const,
  inOutExpo: [0.87, 0, 0.13, 1] as const,
  outQuart: [0.25, 1, 0.5, 1] as const,
} as const

export const durations = {
  instant: 0.1,
  fast: 0.2,
  base: 0.4,
  slow: 0.8,
  hero: 1.2,
} as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1 },
}

export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

export const defaultTransition: Transition = {
  duration: durations.base,
  ease: easings.outExpo,
}

export const hoverLift = {
  y: -2,
  transition: { duration: durations.fast, ease: easings.outQuart },
}

export const hoverGlow = {
  boxShadow: '0 0 24px rgba(215, 70, 40, 0.15)',
  transition: { duration: durations.fast },
}
