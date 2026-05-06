import { cn } from '@/lib/utils'

interface SymbolMarkProps {
  className?: string
  size?: number
}

export function SymbolMark({ className, size = 48 }: SymbolMarkProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * (120 / 180))}
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('shrink-0', className)}
      role="img"
      aria-label="Ovamarcom brand mark"
    >
      <title>Ovamarcom</title>
      <path
        d="M 5 76 C 0 112, 48 118, 88 112 C 128 106, 144 38, 148 4 L 178 76"
        stroke="#D74628"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="137" cy="76" r="7" fill="#D74628" />
    </svg>
  )
}
