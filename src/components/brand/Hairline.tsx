import { cn } from '@/lib/utils'

interface HairlineProps {
  className?: string
  orientation?: 'horizontal' | 'vertical'
}

/**
 * SIG-04 — 1px hairline divider.
 * Doctrine: structure is expressed with lines, not with margin. Reach for
 * Hairline whenever you would otherwise reach for `mt-12` or a soft background.
 */
export function Hairline({ className, orientation = 'horizontal' }: HairlineProps) {
  return (
    <span
      aria-hidden="true"
      role="separator"
      className={cn(
        'block bg-border',
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className,
      )}
    />
  )
}
