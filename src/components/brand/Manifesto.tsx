import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ManifestoProps {
  /** Lead-in label, shown as eyebrow */
  index?: string
  eyebrow?: string
  /** Headline split: pre + emphasised italic + post. */
  pre: string
  emphasis: string
  post: string
  children?: ReactNode
  className?: string
  size?: 'md' | 'lg' | 'xl'
}

/**
 * SIG composite — the manifesto headline pattern.
 * Used in the footer, and any time the doctrine voice needs to be quoted in
 * a hero-scale block. The italic accent is always Instrument Serif, always
 * flame-coloured, and always the editorial pivot of the sentence.
 */
export function Manifesto({
  index,
  eyebrow,
  pre,
  emphasis,
  post,
  children,
  className,
  size = 'xl',
}: ManifestoProps) {
  const sizeClass =
    size === 'xl'
      ? 'text-[clamp(40px,8vw,96px)]'
      : size === 'lg'
        ? 'text-[clamp(34px,6vw,72px)]'
        : 'text-[clamp(24px,4vw,44px)]'

  return (
    <div className={cn('flex flex-col gap-s3', className)}>
      {eyebrow ? (
        <span className="inline-flex items-center gap-2 font-mono text-eyebrow uppercase text-fg-subtle">
          <span aria-hidden className="text-fg-faint">
            {'//'}
          </span>
          {index ? <span className="text-flame">{index}</span> : null}
          <span>{eyebrow}</span>
        </span>
      ) : null}
      <p
        className={cn(
          'font-display font-extrabold tracking-tightest text-foreground',
          'leading-[0.95]',
          sizeClass,
        )}
      >
        {pre}
        {pre ? ' ' : ''}
        <span className="italic-accent text-flame">{emphasis}</span>
        {post ? ' ' : ''}
        {post}
      </p>
      {children ? <div className="text-fg-muted">{children}</div> : null}
    </div>
  )
}
