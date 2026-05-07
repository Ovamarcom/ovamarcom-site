'use client' // needs router for navigation

import { useLocale, useTranslations } from 'next-intl'
import { useRouter, usePathname } from '@/i18n/navigation'
import { Globe } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LOCALES } from '@/lib/constants'

const localeLabels: Record<string, string> = {
  en: 'EN',
  es: 'ES',
  ar: 'AR',
}

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations('common')

  const handleChange = (nextLocale: string) => {
    router.replace(pathname, { locale: nextLocale })
  }

  return (
    <div className="relative flex items-center gap-1" aria-label={t('switchLanguage')}>
      <Globe size={14} className="text-fg-subtle" aria-hidden="true" />
      <div className="flex items-center gap-1">
        {LOCALES.map((loc) => (
          <button
            key={loc}
            onClick={() => handleChange(loc)}
            className={cn(
              'inline-flex min-h-[36px] items-center rounded px-2 font-mono text-xs transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              locale === loc
                ? 'font-semibold text-accent'
                : 'text-fg-muted transition-colors hover:text-foreground',
            )}
            aria-current={locale === loc ? 'true' : undefined}
          >
            {localeLabels[loc]}
          </button>
        ))}
      </div>
    </div>
  )
}
