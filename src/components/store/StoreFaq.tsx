import { useTranslations } from 'next-intl'

export function StoreFaq() {
  const t = useTranslations('store.faq')

  const items = [
    { q: t('items.0.q'), a: t('items.0.a') },
    { q: t('items.1.q'), a: t('items.1.a') },
    { q: t('items.2.q'), a: t('items.2.a') },
    { q: t('items.3.q'), a: t('items.3.a') },
    { q: t('items.4.q'), a: t('items.4.a') },
  ]

  return (
    <section aria-labelledby="faq-heading">
      <p id="faq-heading" className="mb-8 font-mono text-xs uppercase tracking-widest text-accent">
        {t('heading')}
      </p>

      <div className="divide-y divide-border">
        {items.map((item, i) => (
          <details
            key={i}
            className="group py-5 [&>summary::-webkit-details-marker]:hidden [&>summary::marker]:hidden"
          >
            <summary className="flex cursor-pointer items-start justify-between gap-4 text-start">
              <span className="text-base font-medium leading-snug">{item.q}</span>
              <span
                className="mt-0.5 shrink-0 text-fg-muted transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="mt-4 max-w-prose leading-relaxed text-fg-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
