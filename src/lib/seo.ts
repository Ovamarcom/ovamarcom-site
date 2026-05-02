import type { Metadata } from 'next'
import { BRAND, CONTACT } from './constants'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ovamarcom.tech'

interface BuildMetadataOptions {
  title?: string
  description?: string
  locale?: string
  path?: string
}

export function buildMetadata({
  title,
  description = BRAND.description,
  locale = 'en',
  path = '',
}: BuildMetadataOptions = {}): Metadata {
  const fullTitle = title ? `${title} — ${BRAND.agency}` : `${BRAND.agency} · ${BRAND.subTagline}`

  const url = `${BASE_URL}${path}`
  const ogUrl = `${BASE_URL}/${locale}/og?title=${encodeURIComponent(fullTitle)}&subtitle=${encodeURIComponent(description)}&locale=${locale}`

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: url,
      languages: {
        en: `${BASE_URL}/en${path}`,
        es: `${BASE_URL}/es${path}`,
        ar: `${BASE_URL}/ar${path}`,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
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
    },
    authors: [{ name: BRAND.agency, url: CONTACT.github }],
  }
}
