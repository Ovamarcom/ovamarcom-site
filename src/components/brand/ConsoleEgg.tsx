'use client'

import { useEffect } from 'react'
import { BRAND, COMPANY, CONTACT } from '@/lib/constants'

export function ConsoleEgg() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (sessionStorage.getItem('ova-console-shown')) return
    sessionStorage.setItem('ova-console-shown', '1')

    const styles = {
      brand: 'color:#D74628;font-weight:700;font-size:14px',
      dim: 'color:#71717a;font-size:11px',
      normal: 'color:#fafafa;font-size:12px',
    }

    console.log(`%c${BRAND.agency}%c · ${BRAND.tagline}`, styles.brand, styles.dim)
    console.log('%c' + BRAND.description, styles.dim)
    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', styles.dim)
    console.log('%cStack: Next.js · TypeScript · Tailwind · Framer Motion', styles.dim)
    console.log(
      `%cCompany: ${COMPANY.name} · No. ${COMPANY.number} · ${COMPANY.location}`,
      styles.dim,
    )
    console.log(`%cContact: ${CONTACT.email}`, styles.normal)
    console.log(`%c⬡ We're hiring builders → careers@ovamarcom.tech`, styles.brand)
  }, [])

  return null
}
