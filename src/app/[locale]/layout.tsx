import type { Metadata } from 'next'
import { Inter, IBM_Plex_Sans_Arabic } from 'next/font/google'
import localFont from 'next/font/local'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { routing } from '@/i18n/routing'
import { RTL_LOCALES } from '@/lib/constants'
import { buildMetadata } from '@/lib/seo'
import { MotionProvider } from '@/components/motion/MotionProvider'
import { ConsoleEgg } from '@/components/brand/ConsoleEgg'
import { CommandPalette } from '@/components/command/CommandPalette'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Cursor } from '@/components/cursor/Cursor'
import { PageShell } from '@/components/motion/PageShell'
import '../globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const geistMono = localFont({
  src: '../fonts/GeistMonoVF.woff',
  variable: '--font-mono',
  display: 'swap',
  weight: '100 900',
})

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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    ...buildMetadata({ locale }),
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/icon.svg', type: 'image/svg+xml' },
        { url: '/icon.png', sizes: '512x512', type: 'image/png' },
      ],
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
      shortcut: '/favicon.ico',
    },
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound()
  }

  const messages = await getMessages()
  const tCommon = await getTranslations({ locale, namespace: 'common' })
  const isRTL = RTL_LOCALES.includes(locale as 'ar')

  const fontClass = isRTL
    ? `${plexArabic.variable} ${geistMono.variable}`
    : `${inter.variable} ${geistMono.variable} ${plexArabic.variable}`

  return (
    <html
      lang={locale}
      dir={isRTL ? 'rtl' : 'ltr'}
      className={`${fontClass} dark`}
      suppressHydrationWarning
    >
      <body
        className={`bg-background text-foreground antialiased ${isRTL ? 'font-arabic' : 'font-sans'}`}
      >
        <NextIntlClientProvider messages={messages}>
          <MotionProvider>
            <ConsoleEgg />
            <span
              aria-hidden="true"
              style={{ display: 'none' }}
              dangerouslySetInnerHTML={{
                __html:
                  '<!-- ovamarcom.tech | Built with care from London | Web3 · SaaS · IT Services | Hiring builders → careers@ovamarcom.tech | Stack: Next.js · TypeScript · Tailwind · Resend -->',
              }}
            />
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg focus:outline-none"
            >
              {tCommon('skipToContent')}
            </a>
            <Cursor />
            <CommandPalette />
            <Header />
            <main id="main">
              <PageShell>{children}</PageShell>
            </main>
            <Footer />
          </MotionProvider>
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
