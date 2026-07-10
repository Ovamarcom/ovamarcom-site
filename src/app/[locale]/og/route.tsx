import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'
import { BRAND } from '@/lib/constants'

export const runtime = 'edge'

/**
 * Dynamic OG image. All colours now follow the OV—001 doctrine palette:
 *   --ink-000  #0A0A0A   background
 *   --ink-900  #E8E5DD   foreground (never pure white)
 *   --ink-700  #9C9C9C   subtle text
 *   --flame    #FF5B29   accent (the only saturated colour)
 */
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
      {/* SIG-06 — wordmark lockup top-left */}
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
            stroke="#FF5B29"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="137" cy="76" r="7" fill="#FF5B29" />
        </svg>
        <span style={{ color: '#E8E5DD', fontSize: 22, fontWeight: 700, marginLeft: 14, letterSpacing: '-0.03em' }}>
          OVAMARCOM
        </span>
        {/* SIG-02 — flame square period */}
        <span
          style={{
            width: 10,
            height: 10,
            backgroundColor: '#FF5B29',
            marginLeft: 6,
            marginTop: 2,
          }}
        />
      </div>

      {/* Eyebrow — // OV—001 · MMXXVI */}
      <div style={{ display: 'flex', marginBottom: 18, color: '#9C9C9C', fontSize: 14, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
        // OV — 001 · MMXXVI · ENGINEERING DOCTRINE
      </div>

      {/* Title */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <p
          style={{
            color: '#E8E5DD',
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.04,
            margin: 0,
            letterSpacing: '-0.035em',
            maxWidth: 1000,
          }}
        >
          {title}
        </p>
        <p
          style={{
            color: '#C5C2BA',
            fontSize: 24,
            margin: 0,
            lineHeight: 1.4,
          }}
        >
          {subtitle}
        </p>
      </div>

      {/* Footer baseline — meta strip */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 'auto',
          paddingTop: 32,
          borderTop: '1px solid #2A2A2A',
        }}
      >
        <span style={{ color: '#7A7A7A', fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          OVASTORE LTD · EN · GB · MMXXVI
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 6, height: 6, backgroundColor: '#4ADE80' }} />
          <span style={{ color: '#9C9C9C', fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Systems nominal
          </span>
        </div>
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
