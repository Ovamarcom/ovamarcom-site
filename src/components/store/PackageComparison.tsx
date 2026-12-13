import { useTranslations } from 'next-intl'

export function PackageComparison() {
  const t = useTranslations('store.comparison')

  // No prices on the site: the "Quote" column states the quote turnaround,
  // identical for every package.
  const quoteTime = t('quoteTime')

  const rows = [0, 1, 2, 3].map((i) => ({
    name: t(`rows.${i}.name`),
    delivery: t(`rows.${i}.delivery`),
    stack: t(`rows.${i}.stack`),
    bestFor: t(`rows.${i}.bestFor`),
  }))

  return (
    <section aria-labelledby="comparison-heading">
      <p
        id="comparison-heading"
        className="mb-2 font-mono text-xs uppercase tracking-widest text-accent rtl:font-arabic rtl:text-sm rtl:normal-case rtl:tracking-normal"
      >
        {t('heading')}
      </p>

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-xl border border-border md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-bg-elevated/60">
              {(
                [
                  t('colPackage'),
                  t('colQuote'),
                  t('colDelivery'),
                  t('colStack'),
                  t('colBestFor'),
                ] as string[]
              ).map((col) => (
                <th
                  key={col}
                  className="px-5 py-4 text-start font-mono text-xs uppercase tracking-widest text-fg-subtle rtl:font-arabic rtl:text-sm rtl:normal-case rtl:tracking-normal"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={i}
                className="border-b border-border/50 transition-colors last:border-0 hover:bg-bg-elevated/30"
              >
                <td className="px-5 py-4 font-medium">{row.name}</td>
                <td className="px-5 py-4 font-mono text-accent">{quoteTime}</td>
                <td className="px-5 py-4 font-mono text-fg-muted">{row.delivery}</td>
                <td className="px-5 py-4 font-mono text-xs text-fg-muted">{row.stack}</td>
                <td className="px-5 py-4 text-fg-muted">{row.bestFor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile stack */}
      <div className="grid gap-4 md:hidden">
        {rows.map((row, i) => (
          <div key={i} className="rounded-xl border border-border bg-bg-elevated/30 p-5">
            <p className="font-medium">{row.name}</p>
            <p className="mt-1 font-mono text-sm text-accent">
              {t('colQuote')} · {quoteTime}
            </p>
            <p className="mt-1 font-mono text-xs text-fg-muted">{row.delivery}</p>
            <p className="mt-3 font-mono text-xs text-fg-subtle">{row.stack}</p>
            <p className="mt-2 text-sm text-fg-muted">{row.bestFor}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
