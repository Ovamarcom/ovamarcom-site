import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface MetaStripProps {
  items: ReactNode[]
  className?: string
}

/**
 * SIG-05 — mono metadata strip. Example: `EN · GB · MMXXVI`.
 * Place at the foot of a hero, beneath CTAs, or in the footer baseline.
 * The middle-dot separator is structural, not decorative.
 */
export function MetaStrip({ items, className }: MetaStripProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-meta uppercase text-fg-faint',
        className,
      )}
    >
      {items.map((item, i) => (
        <span key={i} className="inline-flex items-center gap-2">
          {item}
          {i < items.length - 1 ? (
            <span aria-hidden="true" className="text-fg-faint">
              ·
            </span>
          ) : null}
        </span>
      ))}
    </div>
  )
}
