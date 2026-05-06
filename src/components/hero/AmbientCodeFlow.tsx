'use client'

const CODE_LINES = [
  '// SPDX-License-Identifier: MIT',
  'contract Ovamarcom {',
  '  bool public secure = true;',
  '  string public mission = "scale";',
  '',
  '  function ship() external onlyOwner {',
  '    emit ProductLaunched();',
  '  }',
  '}',
  '',
  'type Stack = "Web3" | "SaaS" | "IT";',
  'interface Agency<T extends Stack> {',
  '  scale: "infinite";',
  '  ship(): Promise<T>;',
  '}',
  '',
  'const ovamarcom: Agency<Stack> = {',
  '  scale: "infinite",',
  '  ship: async () => "live",',
  '};',
  '',
  'export function Ovamarcom() {',
  '  return (',
  '    <Build runtime="production">',
  '      <Web3 />',
  '      <SaaS />',
  '      <IT />',
  '    </Build>',
  '  );',
  '}',
  '',
  '// Built in London. Shipping globally.',
]

const KEYWORDS = [
  'contract',
  'type',
  'const',
  'export',
  'function',
  'interface',
  'async',
  'public',
  'return',
]

function highlight(line: string) {
  let r = line
  KEYWORDS.forEach((kw) => {
    r = r.replace(new RegExp(`\\b${kw}\\b`, 'g'), `<span class="ambient-keyword">${kw}</span>`)
  })
  return r
}

export function AmbientCodeFlow() {
  const tripled = [...CODE_LINES, ...CODE_LINES, ...CODE_LINES]

  return (
    <div
      className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      aria-hidden="true"
    >
      <div className="ambient-code-track">
        {tripled.map((line, i) => (
          <pre
            key={i}
            className="ambient-code-line"
            dangerouslySetInnerHTML={{ __html: highlight(line) || '&nbsp;' }}
          />
        ))}
      </div>
    </div>
  )
}
