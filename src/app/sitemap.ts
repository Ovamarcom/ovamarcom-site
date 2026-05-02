import type { MetadataRoute } from 'next'
import { LOCALES } from '@/lib/constants'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ovamarcom.tech'

const routes = ['/', '/services', '/store', '/about', '/contact', '/legal/privacy', '/legal/terms']

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  for (const route of routes) {
    for (const locale of LOCALES) {
      const prefix = locale === 'en' ? '' : `/${locale}`
      entries.push({
        url: `${BASE_URL}${prefix}${route === '/' ? '' : route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: route === '/' ? 1 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            LOCALES.map((loc) => {
              const locPrefix = loc === 'en' ? '' : `/${loc}`
              return [loc, `${BASE_URL}${locPrefix}${route === '/' ? '' : route}`]
            }),
          ),
        },
      })
    }
  }

  return entries
}
