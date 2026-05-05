import type { Variants, Transition } from 'framer-motion'

export const easings = {
  outExpo: [0.16, 1, 0.3, 1] as const,
  inOutExpo: [0.87, 0, 0.13, 1] as const,
  outQuart: [0.25, 1, 0.5, 1] as const,
  outCubic: [0.33, 1, 0.68, 1] as const,
} as const

export const durations = {
  instant: 0.1,
  fast: 0.2,
  base: 0.4,
  slow: 0.7,
  hero: 1.2,
} as const

/* ── Fade / slide variants ── */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -16 },
  visible: { opacity: 1, y: 0 },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
}

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0 },
}

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0 },
}

/* ── Stagger containers ── */
export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

export const staggerFast: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
}

export const staggerSlow: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.12 } },
}

/* ── Transitions ── */
export const defaultTransition: Transition = {
  duration: durations.base,
  ease: easings.outExpo,
}

export const fastTransition: Transition = {
  duration: durations.fast,
  ease: easings.outQuart,
}

export const slowTransition: Transition = {
  duration: durations.slow,
  ease: easings.outExpo,
}

/* ── Hover interaction helpers ── */
export const hoverLift = {
  y: -3,
  transition: { duration: durations.fast, ease: easings.outQuart },
}

export const hoverGlow = {
  boxShadow: '0 8px 32px rgba(215, 70, 40, 0.10)',
  transition: { duration: durations.fast },
}

/* ── Card hover (combine translate + shadow) ── */
export const cardHoverVariants: Variants = {
  rest: { y: 0, boxShadow: '0 0 0 rgba(215,70,40,0)' },
  hover: {
    y: -4,
    boxShadow: '0 12px 40px rgba(215, 70, 40, 0.10)',
    transition: { duration: durations.fast, ease: easings.outQuart },
  },
}

/* ── Checkmark draw (for form success) ── */
export const checkmarkVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 0.5, ease: easings.outExpo },
      opacity: { duration: 0.15 },
    },
  },
}

/* ── Number counter (CSS only, see useCountUp hook) ── */
export const countUp = {
  visible: { transition: { staggerChildren: 0.1 } },
}
