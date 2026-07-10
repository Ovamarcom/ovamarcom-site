export const BRAND = {
  agency: 'Ovamarcom',
  store: 'Ovastore Ltd',
  wordmark: 'ovamarcom',
  tagline: 'Building software that scales',
  subTagline: 'Web3 · SaaS · IT Services',
  description:
    'Web3, SaaS, and the systems behind them. Engineering studio for founders shipping at scale.',
} as const

export const COMPANY = {
  name: 'Ovastore Ltd',
  number: '16823643',
  location: 'London, United Kingdom',
  incorporated: '2025-10-31',
} as const

export const CONTACT = {
  email: 'contact@ovamarcom.tech',
  telegramCEO: 'https://t.me/MRGHALI',
  twitter: 'https://x.com/ovamarcom',
  linkedin: 'https://linkedin.com/company/ovamarcom',
  github: 'https://github.com/Ovamarcom',
} as const

export const CHANNELS = {
  cryptoNews: 'https://t.me/ovacrypto',
  signal: 'https://t.me/ovasignal',
} as const

export const STATS = {
  projects: { value: 30, suffix: '+' },
  clients: { value: 19, suffix: '+' },
  years: { value: 3, suffix: '+' },
} as const

export const COLORS = {
  // Doctrine OV—001 · flame is the sole accent
  accent: '#FF5B29',
  bg: '#0A0A0A', // --ink-000 (never #000)
  fg: '#E8E5DD', // --ink-900 (never #FFF)
} as const

export const LOCALES = ['en', 'es', 'ar'] as const
export const DEFAULT_LOCALE = 'en' as const
export const RTL_LOCALES = ['ar'] as const

export type Locale = (typeof LOCALES)[number]
