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
    <motion.article
      className="group flex flex-col"
      initial={reducedMotion ? false : 'hidden'}
      animate={inView ? 'visible' : 'hidden'}
      variants={reducedMotion ? {} : fadeUp}
      transition={{ ...defaultTransition, delay: index * 0.09 }}
    >
      {/* Pure brushstroke — the avatar IS the mark */}
      <div className="mb-6 flex h-16 items-end">
        <BrushstrokeAvatar name={name} width={140} />
      </div>

      <div className="space-y-1">
        <p className="font-semibold leading-snug">{name}</p>
        <p className="font-mono text-[11px] uppercase tracking-widest text-accent">{role}</p>
        <p className="mt-3 text-sm leading-relaxed text-fg-muted">{bio}</p>
      </div>
    </motion.article>
  )
}
