import { cn } from '@/lib/utils'

interface WordmarkProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: 'text-base',
  md: 'text-xl',
  lg: 'text-3xl',
}

export function Wordmark({ className, size = 'md' }: WordmarkProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-semibold tracking-tight',
        sizes[size],
        className,
      )}
    >
      <span className="text-foreground">ovamarcom</span>
      <span aria-hidden="true" className="ms-1 inline-block size-1.5 rounded-full bg-accent" />
      <span className="sr-only">Ovamarcom</span>
    </span>
  )
}
