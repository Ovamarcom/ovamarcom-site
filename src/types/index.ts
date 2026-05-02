import type { LOCALES } from '@/lib/constants'

export type Locale = (typeof LOCALES)[number]

export interface NavItem {
  label: string
  href: string
  external?: boolean
}

export interface SocialLink {
  platform: string
  href: string
  label: string
}
