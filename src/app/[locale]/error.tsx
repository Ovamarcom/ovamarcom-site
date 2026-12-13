'use client' // required for error boundaries

import { useTranslations } from 'next-intl'

export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations('common')

  return (
    <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-6 text-center">
      <h2 className="text-2xl font-semibold text-foreground">{t('error')}</h2>
      <button
        onClick={reset}
        className="inline-flex h-11 items-center rounded-lg bg-accent px-6 font-medium text-accent-fg transition-colors duration-fast hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {t('tryAgain')}
      </button>
    </div>
  )
}
