import createNextIntlPlugin from 'next-intl/plugin'
import withBundleAnalyzerFactory from '@next/bundle-analyzer'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')
const withBundleAnalyzer = withBundleAnalyzerFactory({
  enabled: process.env.ANALYZE === 'true',
})

/**
 * Content Security Policy — Doctrine P—03 (POKA-YOKE).
 * The CSP is the structural guard. If an attacker (or a careless dependency)
 * tries to inject a script, the browser refuses to execute it.
 *
 * Notes:
 *   - `'unsafe-inline'` / `'unsafe-eval'` on script-src remain temporarily
 *     because Next.js 14 inlines runtime hydration scripts and framer-motion
 *     evaluates style strings. They will be removed once we migrate to
 *     strict-dynamic + nonce-based scripts (Next 15 has first-class support).
 *   - `connect-src` allows `https://api.web3forms.com` — the contact form POSTs
 *     there straight from the browser (static export, no API route). Nothing
 *     else cross-origin is fetched.
 *   - Vercel Analytics/Speed Insights domains were removed with the move off
 *     Vercel.
 *   - `frame-ancestors 'none'` is the structural equivalent of X-Frame-Options DENY.
 */
const ContentSecurityPolicy = `
  default-src 'self';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  object-src 'none';
  script-src 'self' 'unsafe-inline' 'unsafe-eval';
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  img-src 'self' data: blob: https:;
  font-src 'self' data: https://fonts.gstatic.com;
  connect-src 'self' https://api.web3forms.com;
  upgrade-insecure-requests;
`
  .replace(/\s{2,}/g, ' ')
  .trim()

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for Hostinger (PHP shared hosting, no Node.js runtime).
  // Produces a fully static `out/` directory at build time.
  output: 'export',
  trailingSlash: true, // required for Hostinger URL routing (dir/index.html)
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  productionBrowserSourceMaps: false,
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react'],
    // TODO: ENABLE WHEN STABLE — view transitions API
  },
  images: {
    // Next's image optimizer is a runtime service — unavailable on static
    // hosting, so images must be served as-is.
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // NOTE: `headers()` below is NOT applied to `output: 'export'` builds — Next
  // ignores it and the security headers must instead be configured at the web
  // server (Hostinger .htaccess). Kept here as the source of truth for the
  // header set; Phase 3 will translate it into .htaccess directives.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: ContentSecurityPolicy },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value:
              'camera=(), microphone=(), geolocation=(), interest-cohort=(), payment=(), usb=()',
          },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
        ],
      },
    ]
  },
}

export default withBundleAnalyzer(withNextIntl(nextConfig))
