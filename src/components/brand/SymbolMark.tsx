import { cn } from '@/lib/utils'

interface SymbolMarkProps {
  className?: string
  size?: number
}

export function SymbolMark({ className, size = 32 }: SymbolMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('shrink-0', className)}
      role="img"
      aria-label="Ovamarcom OA symbol"
    >
      <title>Ovamarcom OA symbol</title>
      {/* White circle O — left side, stroke only */}
      <circle cx="11" cy="16" r="8.5" stroke="white" strokeWidth="2" fill="none" />
      {/* Orange brushstroke A — right side, filled path */}
      <path
        d="M19 24 L23.5 9 L28 24"
        stroke="#D74628"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Crossbar of A */}
      <path
        d="M20.5 18.5 L26.5 18.5"
        stroke="#D74628"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Accent dot below A */}
      <circle cx="23.5" cy="26.5" r="1.5" fill="#D74628" />
    </svg>
  )
}
