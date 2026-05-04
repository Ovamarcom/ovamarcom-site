'use client'

import { motion } from 'framer-motion'
import { fadeUp, defaultTransition } from '@/lib/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { BrushstrokeAvatar } from './BrushstrokeAvatar'

interface TeamCardProps {
  name: string
  role: string
  bio: string
  index: number
  inView: boolean
}

export function TeamCard({ name, role, bio, index, inView }: TeamCardProps) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className="flex flex-col gap-6 pt-4"
      initial={reducedMotion ? false : 'hidden'}
      animate={inView ? 'visible' : 'hidden'}
      variants={reducedMotion ? {} : fadeUp}
      transition={{ ...defaultTransition, delay: index * 0.08 }}
    >
      <BrushstrokeAvatar name={name} size={72} />
      <div className="mt-4 space-y-1">
        <p className="font-semibold">{name}</p>
        <p className="font-mono text-xs uppercase tracking-widest text-accent">{role}</p>
        <p className="mt-3 text-sm leading-relaxed text-fg-muted">{bio}</p>
      </div>
    </motion.div>
  )
}
