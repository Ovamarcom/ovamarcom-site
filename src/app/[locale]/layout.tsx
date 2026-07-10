import type { Metadata, Viewport } from 'next'
import {
  Inter,
  Syne,
  Instrument_Serif,
  JetBrains_Mono,
  IBM_Plex_Sans_Arabic,
} from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { routing } from '@/i18n/routing'
import { RTL_LOCALES, BRAND, COMPANY, CONTACT } from '@/lib/constants'
import { env } from '@/lib/env'
import { buildMetadata } from '@/lib/seo'
import { MotionProvider } from '@/components/motion/MotionProvider'
import { CinematicLoad } from '@/components/motion/CinematicLoad'
import { BrandConsole } from '@/components/BrandConsole'
import { CommandPalette } from '@/components/command/CommandPalette'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { FlameCursor } from '@/components/cursor/FlameCursor'
import '../globals.css'

// Display — OV signature face. Syne 600/700/800, no italic.
const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

// Editorial italic accent — used inline inside display headlines.
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

// Body — Inter 300/400/500.
const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-inter',
  display: 'swap',
})

// Mono — JetBrains Mono. Geist Mono retired (duplicate).
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

// Arabic.
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
})

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'dark',
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    ...buildMetadata({ locale }),
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '32x32' },
        { url: '/icon.svg', type: 'image/svg+xml' },
        { url: '/icon.png', sizes: '512x512', type: 'image/png' },
      ],
      apple: { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    },
    manifest: '/manifest.webmanifest',
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound()
  }

  // Static export: pin the locale from the route param so next-intl does NOT
  // fall back to reading it from request headers (which forces dynamic
  // rendering and breaks `output: 'export'`). Must run before any other
  // next-intl server call in this render.
  setRequestLocale(locale)

  const messages = await getMessages()
  const tCommon = await getTranslations({ locale, namespace: 'common' })
  const isRTL = RTL_LOCALES.includes(locale as 'ar')

  const fontClass = `${syne.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} ${plexArabic.variable}`

  // JSON-LD Organization + WebSite — for Google Knowledge Panel.
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${env.NEXT_PUBLIC_SITE_URL}/#organization`,
    name: BRAND.agency,
    legalName: COMPANY.name,
    url: env.NEXT_PUBLIC_SITE_URL,
    logo: `${env.NEXT_PUBLIC_SITE_URL}/icon.png`,
    email: CONTACT.email,
    description: BRAND.description,
    foundingDate: COMPANY.incorporated,
    identifier: `Company No. ${COMPANY.number}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: COMPANY.location.split(',')[0]?.trim(),
      addressCountry: 'GB',
    },
    sameAs: [CONTACT.linkedin, CONTACT.twitter, CONTACT.github],
  }
  const siteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${env.NEXT_PUBLIC_SITE_URL}/#website`,
    url: env.NEXT_PUBLIC_SITE_URL,
    name: BRAND.agency,
    publisher: { '@id': `${env.NEXT_PUBLIC_SITE_URL}/#organization` },
    inLanguage: locale,
  }

  return (
    <html
      lang={locale}
      dir={isRTL ? 'rtl' : 'ltr'}
      className={`${fontClass} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
      </head>
      <body
        className={`bg-background text-foreground antialiased ${isRTL ? 'font-arabic' : 'font-sans'}`}
      >
        <NextIntlClientProvider messages={messages}>
          <MotionProvider>
            <CinematicLoad />
            <BrandConsole />
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[10001] focus:bg-flame focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-accent-fg focus:outline-none"
            >
              {tCommon('skipToContent')}
            </a>
            <FlameCursor />
            <CommandPalette />
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </MotionProvider>
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
