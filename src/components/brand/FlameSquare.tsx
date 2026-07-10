import { cn } from '@/lib/utils'

interface FlameSquareProps {
  size?: number
  className?: string
}

/**
 * SIG-02 — the 8×8 px flame square that prefaces section headings.
 * Doctrine: a recognisable, restrained mark. Use it once per section, never
 * inside flowing text. It signs the heading the way a paragraph mark would.
 */
export function FlameSquare({ size = 8, className }: FlameSquareProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-block translate-y-[-1px] bg-flame align-middle', className)}
      style={{ width: size, height: size }}
    />
  )
}
