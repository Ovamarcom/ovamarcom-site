import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'

/** Store banner above the package grid: fixed scope, clear timeline, quote in 24h. */
export function QuoteBanner({ className }: { className?: string }) {
  const t = useTranslations('store.quote')

  return (
    <div
      className={cn(
        'flex items-center justify-center gap-3 rounded-xl border border-border bg-bg-elevated/40 px-5 py-4',
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
      <p className="text-center font-mono text-xs uppercase tracking-widest text-fg-muted rtl:font-arabic rtl:text-sm rtl:normal-case rtl:tracking-normal">
        {t('banner')}
      </p>
    </div>
  )
}
