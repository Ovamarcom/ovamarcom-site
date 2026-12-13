import type { Metadata } from 'next'
import { BRAND, CONTACT } from './constants'

/**
 * Public origin — the one source for every absolute URL the build emits:
 * metadataBase, canonical + hreflang tags, OG images, sitemap.xml, robots.txt.
 *
 * Static export: read when `next build` runs, so whatever that environment
 * holds ships. `npm run deploy` builds from `.env.local`, which must carry the
 * production origin — a dev `http://localhost:3000` there is how localhost
 * reached the live sitemap and canonicals. `||` so an empty value falls back too.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ovamarcom.tech').replace(
  /\/+$/,
  '',
)

interface BuildMetadataOptions {
  title?: string
  description?: string
  locale?: string
  path?: string
}

/**
 * Build per-page Metadata.
 *
 * Hreflang rule (Poka-Yoke): `localePrefix: 'as-needed'` means English routes
 * live at the bare URL (no `/en` prefix). The hreflang `en` URL therefore
 * MUST omit `/en` — otherwise Google crawls a 404. The previous shape was
 * `${SITE_URL}/en${path}` and was actively harmful.
 */
export function buildMetadata({
  title,
  description = BRAND.description,
  locale = 'en',
  path = '',
}: BuildMetadataOptions = {}): Metadata {
  const fullTitle = title ? `${title} — ${BRAND.agency}` : `${BRAND.agency} · ${BRAND.subTagline}`

  const cleanPath = path.startsWith('/') ? path : `/${path}`.replace(/\/$/, '')
  const enUrl = `${SITE_URL}${cleanPath || ''}`
  const esUrl = `${SITE_URL}/es${cleanPath || ''}`
  const arUrl = `${SITE_URL}/ar${cleanPath || ''}`
  const canonical = locale === 'es' ? esUrl : locale === 'ar' ? arUrl : enUrl

  // Static export (Hostinger) cannot run the dynamic /[locale]/og ImageResponse
  // route — that route is disabled (route.tsx.bak). Point to a single static
  // OG image served from /public instead.
  // TODO(phase-2): generate public/og-image.png (1200×630) — until it exists,
  // social cards will 404 the image. A per-locale/per-page variant can be added
  // later as static files (e.g. /og-image-es.png) if needed.
  const ogUrl = `${SITE_URL}/og-image.png`

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical,
      languages: {
        // English routes have NO locale prefix (localePrefix: 'as-needed').
        en: enUrl,
        es: esUrl,
        ar: arUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: BRAND.agency,
      locale,
      type: 'website',
      images: [{ url: ogUrl, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogUrl],
      site: '@ovamarcom',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
    authors: [{ name: BRAND.agency, url: CONTACT.github }],
    formatDetection: { email: false, telephone: false, address: false },
  }
}
