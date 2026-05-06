'use client'

import { useEffect } from 'react'

export function BrandConsole() {
  useEffect(() => {
    if (sessionStorage.getItem('ovamarcom-console-printed')) return
    console.log(
      `%c
╔═══════════════════════════════════╗
║       ovamarcom·                  ║
║   Building software that scales.  ║
║   Web3 · SaaS · IT Services       ║
║                                   ║
║   github.com/Ovamarcom            ║
║   contact@ovamarcom.tech          ║
╚═══════════════════════════════════╝
`,
      'color: #D74628; font-family: "JetBrains Mono", monospace; font-size: 12px;',
    )
    sessionStorage.setItem('ovamarcom-console-printed', 'true')
  }, [])
  return null
}
