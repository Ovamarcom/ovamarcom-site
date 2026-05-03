import type { LucideIcon } from 'lucide-react'
import { Layers, Hexagon, Rocket } from 'lucide-react'

export type Service = {
  slug: 'saas' | 'web3' | 'mvp'
  icon: LucideIcon
  title: string // i18n key
  oneLiner: string // i18n key
  bullets: string[] // array of i18n keys
  href: string
}

export const services: Service[] = [
  {
    slug: 'saas',
    icon: Layers,
    title: 'services.saas.title',
    oneLiner: 'services.saas.oneLiner',
    bullets: ['services.saas.b1', 'services.saas.b2', 'services.saas.b3'],
    href: '/services#saas',
  },
  {
    slug: 'web3',
    icon: Hexagon,
    title: 'services.web3.title',
    oneLiner: 'services.web3.oneLiner',
    bullets: ['services.web3.b1', 'services.web3.b2', 'services.web3.b3'],
    href: '/services#web3',
  },
  {
    slug: 'mvp',
    icon: Rocket,
    title: 'services.mvp.title',
    oneLiner: 'services.mvp.oneLiner',
    bullets: ['services.mvp.b1', 'services.mvp.b2', 'services.mvp.b3'],
    href: '/services#mvp',
  },
]
