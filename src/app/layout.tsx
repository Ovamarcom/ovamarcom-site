import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/seo'

// Resolves relative metadata URLs (OG images, canonicals) against the production
// origin. buildMetadata() sets the same base on every [locale] page; this is the
// fallback for any route that does not call it.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children
}
