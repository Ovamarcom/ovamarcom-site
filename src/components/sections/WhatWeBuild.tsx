'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import {
  ArrowRight,
  FileCode2,
  Wallet,
  LayoutDashboard,
  Rocket,
  Palette,
  Smartphone,
} from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, stagger, defaultTransition } from '@/lib/motion'
import { Container } from '@/components/layout/Container'
import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

interface ServiceCard {
  titleKey: string
  descKey: string
  href: string
  icon: LucideIcon
}

const CATEGORIES: Array<{
  labelKey: string
  cards: ServiceCard[]
}> = [
  {
    labelKey: 'web3Label',
    cards: [
      {
        titleKey: 'c1title',
        descKey: 'c1desc',
        href: '/services#smart-contracts',
        icon: FileCode2,
      },
      { titleKey: 'c2title', descKey: 'c2desc', href: '/services#dapp', icon: Wallet },
    ],
  },
  {
    labelKey: 'saasLabel',
    cards: [
      {
        titleKey: 'c3title',
        descKey: 'c3desc',
        href: '/services#saas-product',
        icon: LayoutDashboard,
      },
      { titleKey: 'c4title', descKey: 'c4desc', href: '/services#mvp', icon: Rocket },
    ],
  },
  {
    labelKey: 'itLabel',
    cards: [
      { titleKey: 'c5title', descKey: 'c5desc', href: '/services#uiux', icon: Palette },
      { titleKey: 'c6title', descKey: 'c6desc', href: '/services#mobile', icon: Smartphone },
    ],
  },
]

export function WhatWeBuild() {
  const t = useTranslations('home.what')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="what" ref={ref} className="py-24">
      <Container>
        {/* Heading */}
        <motion.div
          className="mb-16 text-center"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : fadeUp}
          transition={defaultTransition}
        >
          <p className="mb-3 font-mono text-sm uppercase tracking-widest text-accent">
            {t('eyebrow')}
          </p>
          <h2 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            {t('heading')}
          </h2>
          <p className="mt-4 text-lg text-fg-muted">{t('subhead')}</p>
        </motion.div>

        {/* Categories */}
        <div className="space-y-14">
          {CATEGORIES.map((cat, ci) => (
            <motion.div
              key={ci}
              initial={reducedMotion ? false : 'hidden'}
              animate={inView ? 'visible' : 'hidden'}
              variants={reducedMotion ? {} : stagger}
            >
              {/* Category label */}
              <motion.p
                className="mb-6 font-mono text-xs uppercase tracking-widest text-fg-subtle"
                variants={reducedMotion ? {} : fadeUp}
                transition={{ ...defaultTransition, delay: ci * 0.05 }}
              >
                {t(cat.labelKey as 'web3Label')}
              </motion.p>

              {/* Cards */}
              <div className="grid gap-6 md:grid-cols-2">
                {cat.cards.map((card) => {
                  const Icon = card.icon
                  return (
                    <motion.div
                      key={card.titleKey}
                      className="group relative flex flex-col rounded-2xl border border-border bg-bg-elevated p-8 transition-colors duration-200 hover:border-accent/30"
                      variants={reducedMotion ? {} : fadeUp}
                      transition={defaultTransition}
                    >
                      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background">
                        <Icon
                          size={22}
                          className="text-fg-muted transition-colors group-hover:text-accent"
                        />
                      </div>

                      <h3 className="mb-2 text-xl font-semibold text-foreground">
                        {t(card.titleKey as 'c1title')}
                      </h3>
                      <p className="mb-8 flex-1 text-fg-muted">{t(card.descKey as 'c1desc')}</p>

                      <Link
                        href={card.href as '/services'}
                        className={cn(
                          'inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted',
                          'transition-all duration-200 group-hover:gap-2.5 group-hover:text-accent',
                        )}
                      >
                        {t('learnMore')}
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
