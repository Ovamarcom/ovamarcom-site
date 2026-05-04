import { useTranslations } from 'next-intl'

export function PackageComparison() {
  const t = useTranslations('store.comparison')

  const rows = [
    {
      name: t('rows.0.name'),
      price: t('rows.0.price'),
      delivery: t('rows.0.delivery'),
      stack: t('rows.0.stack'),
      bestFor: t('rows.0.bestFor'),
    },
    {
      name: t('rows.1.name'),
      price: t('rows.1.price'),
      delivery: t('rows.1.delivery'),
      stack: t('rows.1.stack'),
      bestFor: t('rows.1.bestFor'),
    },
    {
      name: t('rows.2.name'),
      price: t('rows.2.price'),
      delivery: t('rows.2.delivery'),
      stack: t('rows.2.stack'),
      bestFor: t('rows.2.bestFor'),
    },
    {
      name: t('rows.3.name'),
      price: t('rows.3.price'),
      delivery: t('rows.3.delivery'),
      stack: t('rows.3.stack'),
      bestFor: t('rows.3.bestFor'),
    },
  ]

  return (
    <section aria-labelledby="comparison-heading">
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent">{t('heading')}</p>

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-xl border border-border md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-bg-elevated/60">
              {(
                [
                  t('colPackage'),
                  t('colPrice'),
                  t('colDelivery'),
                  t('colStack'),
                  t('colBestFor'),
                ] as string[]
              ).map((col) => (
                <th
                  key={col}
                  className="px-5 py-4 text-start font-mono text-xs uppercase tracking-widest text-fg-subtle"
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
                <td className="px-5 py-4 font-mono text-accent">{row.price}</td>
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
            <p className="mt-1 font-mono text-lg font-semibold text-accent">{row.price}</p>
            <p className="mt-1 font-mono text-xs text-fg-muted">{row.delivery}</p>
            <p className="mt-3 font-mono text-xs text-fg-subtle">{row.stack}</p>
            <p className="mt-2 text-sm text-fg-muted">{row.bestFor}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
