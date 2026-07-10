import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface EyebrowProps {
  index?: string
  children: ReactNode
  className?: string
}

/**
 * SIG-01 — numbered eyebrow tag, mono uppercase. Example: `// 01  PROTOCOL ONE`.
 * Use above a section heading. The `// ` is part of the signature — it borrows
 * the syntax of code comments, which is intentional: this is an engineering
 * studio, not a marketing one.
 */
export function Eyebrow({ index, children, className }: EyebrowProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-mono text-eyebrow uppercase text-fg-subtle',
        className,
      )}
    >
      <span aria-hidden="true" className="text-fg-faint">
        {'//'}
      </span>
      {index ? <span className="text-flame">{index}</span> : null}
      <span>{children}</span>
    </span>
  )
}
