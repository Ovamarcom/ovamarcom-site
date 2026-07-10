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

/**
 * Builder card — Doctrine treatment.
 * Each member sits inside a portrait surface (B&W placeholder until photos),
 * the role is mono-uppercase prefixed with `// `, the bio is one sentence.
 * On hover: subtle scale + flame square reveal in the corner.
 */
export function TeamCard({ name, role, bio, index, inView }: TeamCardProps) {
  const reducedMotion = useReducedMotion()
  const initials = name
    .split(/\s+/)
    .map((p) => p[0] ?? '')
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <motion.article
      className="group flex flex-col"
      initial={reducedMotion ? false : 'hidden'}
      animate={inView ? 'visible' : 'hidden'}
      variants={reducedMotion ? {} : fadeUp}
      transition={{ ...defaultTransition, delay: index * 0.08 }}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-elevated transition-transform duration-base ease-out-ova group-hover:scale-[1.01]">
        <div className="absolute inset-0 flex items-center justify-center">
          <BrushstrokeAvatar name={name} width={140} />
        </div>
        {/* Flame square corner — SIG-02 */}
        <span
          aria-hidden
          className="absolute start-3 top-3 inline-block bg-flame opacity-0 transition-opacity duration-base ease-out-ova group-hover:opacity-100"
          style={{ width: 8, height: 8 }}
        />
        {/* Mono index badge */}
        <span className="absolute end-3 top-3 font-mono text-meta uppercase tracking-meta text-fg-faint">
          {String(index + 1).padStart(2, '0')}
        </span>
        {/* Initials fallback overlay (subtle) */}
        <span className="pointer-events-none absolute bottom-3 end-3 font-display text-meta uppercase text-fg-subtle/40">
          {initials}
        </span>
      </div>

      <div className="mt-s3 space-y-1">
        <p className="font-mono text-eyebrow uppercase tracking-meta text-flame">
          {'// '}
          {role}
        </p>
        <p className="text-h6 font-display font-bold tracking-tightest text-foreground">{name}</p>
        <p className="text-body mt-2 leading-relaxed text-fg-muted">{bio}</p>
      </div>
    </motion.article>
  )
}
