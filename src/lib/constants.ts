export const BRAND = {
  agency: 'Ovamarcom',
  store: 'Ovastore Ltd',
  wordmark: 'ovamarcom',
  tagline: 'Building SaaS & Web3 systems',
  subTagline: 'Clean. Secure. Scalable.',
  description:
    'Ovamarcom builds scalable SaaS and secure Web3 systems for startup founders and Web3 teams.',
} as const

export const COMPANY = {
  name: 'Ovastore Ltd',
  number: '16823643',
  location: 'London, United Kingdom',
  incorporated: '2025-10-31',
} as const

export const CONTACT = {
  email: 'hello@ovamarcom.tech',
  telegram: 'https://t.me/ovamarcom',
  twitter: 'https://x.com/ovamarcom',
  linkedin: 'https://linkedin.com/company/ovamarcom',
  github: 'https://github.com/Ovamarcom',
} as const

export const STATS = {
  projects: { value: 30, suffix: '+' },
  clients: { value: 20, suffix: '+' },
  years: { value: 3, suffix: '+' },
} as const

export const COLORS = {
  accent: '#D74628',
  bg: '#0A0A0A',
  fg: '#FAFAFA',
} as const

export const LOCALES = ['en', 'es', 'ar'] as const
export const DEFAULT_LOCALE = 'en' as const
export const RTL_LOCALES = ['ar'] as const

export type Locale = (typeof LOCALES)[number]
