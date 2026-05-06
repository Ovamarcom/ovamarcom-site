import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'
import { BRAND } from '@/lib/constants'

export const runtime = 'edge'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const title = searchParams.get('title') ?? BRAND.agency
  const subtitle = searchParams.get('subtitle') ?? BRAND.description
  const locale = searchParams.get('locale') ?? 'en'

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#0A0A0A',
        padding: '60px',
        fontFamily: locale === 'ar' ? 'sans-serif' : 'sans-serif',
      }}
    >
      {/* OA symbol top-left */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: 'auto',
        }}
      >
        <svg width="90" height="60" viewBox="0 0 180 120" fill="none">
          <path
            d="M 5 76 C 0 112, 48 118, 88 112 C 128 106, 144 38, 148 4 L 178 76"
            stroke="#D74628"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="137" cy="76" r="7" fill="#D74628" />
        </svg>
        <span style={{ color: '#FAFAFA', fontSize: 20, fontWeight: 600, marginLeft: 12 }}>
          ovamarcom
        </span>
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#D74628',
            marginLeft: 4,
            marginTop: 2,
          }}
        />
      </div>

      {/* Title */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <p
          style={{
            color: '#FAFAFA',
            fontSize: 56,
            fontWeight: 600,
            lineHeight: 1.1,
            margin: 0,
            letterSpacing: '-0.03em',
          }}
        >
          {title}
        </p>
        <p
          style={{
            color: '#A1A1AA',
            fontSize: 24,
            margin: 0,
            lineHeight: 1.4,
          }}
        >
          {subtitle}
        </p>
      </div>

      {/* Vermilion dot bottom-right */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginTop: 'auto',
        }}
      >
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: '50%',
            backgroundColor: '#D74628',
          }}
        />
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      headers: {
        'Cache-Control': 'public, max-age=86400',
      },
    },
  )
}
