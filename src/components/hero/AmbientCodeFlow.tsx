'use client'

import { useMemo } from 'react'

const CODE_LINES = [
  'const deploy = async () => {',
  '  await build({ target: "edge" })',
  '  return ship()',
  '}',
  'type Scale = "∞"',
  'contract OVA {',
  '  bool secure = true;',
  '  emit Launch();',
  '}',
  'fn handle(req: Request) {',
  '  match req.intent {',
  '    Build => deploy(),',
  '    Scale => grow(),',
  '  }',
  '}',
  'export const stack = [',
  '  "Web3", "SaaS", "IT",',
  '] as const',
  'interface Agency {',
  '  build: () => Promise<void>',
  '  scale: "infinite"',
  '}',
  'SELECT * FROM wins',
  'WHERE client = ANY',
  'ORDER BY impact DESC',
  'useEffect(() => {',
  '  ship(feature)',
  '}, [ready])',
  '<Ovamarcom>',
  '  <Build />',
  '  <Scale />',
  '</Ovamarcom>',
  'git push origin main',
  '✓ deployed in 12s',
  'pnpm run build',
  '▶ ovamarcom.tech',
]

const KEYWORDS = [
  'const',
  'async',
  'await',
  'return',
  'type',
  'contract',
  'bool',
  'true',
  'emit',
  'fn',
  'match',
  'export',
  'interface',
  'SELECT',
  'FROM',
  'WHERE',
  'ORDER',
  'useEffect',
  'git',
]

function highlightLine(line: string) {
  let result = line
  KEYWORDS.forEach((kw) => {
    result = result.replace(
      new RegExp(`\\b${kw}\\b`, 'g'),
      `<span style="color:rgb(215,70,40)">${kw}</span>`,
    )
  })
  return result
}

interface AmbientCodeFlowProps {
  columns?: number
  className?: string
}

export function AmbientCodeFlow({ columns = 4, className }: AmbientCodeFlowProps) {
  const cols = useMemo(() => {
    return Array.from({ length: columns }, (_, ci) => {
      const offset = ci * Math.floor(CODE_LINES.length / columns)
      const rotated = [...CODE_LINES.slice(offset), ...CODE_LINES.slice(0, offset)]
      return [...rotated, ...rotated, ...rotated]
    })
  }, [columns])

  return (
    <div
      className={className}
      aria-hidden="true"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap: '1.5rem',
        overflow: 'hidden',
        height: '100%',
        opacity: 'var(--code-flow-opacity, 0.07)',
        fontFamily: 'var(--font-mono, monospace)',
        fontSize: '11px',
        lineHeight: '1.9',
        color: 'rgb(250 250 250)',
        userSelect: 'none',
      }}
    >
      {cols.map((lines, ci) => (
        <div key={ci} style={{ overflow: 'hidden', height: '100%' }}>
          <div className="code-flow-col" style={{ animationDelay: `${ci * -7}s` }}>
            {lines.map((line, li) => (
              <div
                key={li}
                dangerouslySetInnerHTML={{ __html: highlightLine(line) }}
                style={{ whiteSpace: 'pre', padding: '0 0.25rem' }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
