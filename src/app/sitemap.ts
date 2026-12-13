import type { MetadataRoute } from 'next'
import { DEFAULT_LOCALE, LOCALES } from '@/lib/constants'
import { SITE_URL } from '@/lib/seo'

const routes = ['/', '/services', '/store', '/about', '/contact', '/legal/privacy', '/legal/terms']

/**
 * Absolute URL of `route` in `locale`, in the exact shape each page's own
 * canonical tag uses: English unprefixed (localePrefix 'as-needed') and a
 * trailing slash (trailingSlash: true). On Hostinger the slash-less form is a
 * 301 (/services → /en/services/) or a 404 (/es, /ar), so listing it would fill
 * the sitemap with redirects and dead links.
 */
function localizedUrl(locale: string, route: string) {
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`
  return `${SITE_URL}${prefix}${route === '/' ? '' : route}/`
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  for (const route of routes) {
    for (const locale of LOCALES) {
      entries.push({
        url: localizedUrl(locale, route),
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: route === '/' ? 1 : 0.8,
        alternates: {
          languages: Object.fromEntries(LOCALES.map((loc) => [loc, localizedUrl(loc, route)])),
        },
      })
    }
  }

  return entries
}
