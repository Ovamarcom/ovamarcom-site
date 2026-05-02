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
        <svg width="48" height="48" viewBox="0 0 32 32" fill="none">
          <circle cx="11" cy="16" r="8.5" stroke="white" strokeWidth="2" />
          <path
            d="M 19 24 L 23.5 9 L 28 24"
            stroke="#D74628"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 20.5 18.5 L 26.5 18.5"
            stroke="#D74628"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="23.5" cy="26.5" r="1.5" fill="#D74628" />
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
