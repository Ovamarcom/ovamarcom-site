'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, defaultTransition, staggerFast } from '@/lib/motion'
import { Container } from '@/components/layout/Container'
import { CodeSnippetDecor } from '@/components/decor/CodeSnippetDecor'

const SERVICES = [
  {
    index: '01',
    titleKey: 'c1title',
    descKey: 'c1desc',
    tag: 'WEB3',
    href: '/services#smart-contracts',
  },
  { index: '02', titleKey: 'c2title', descKey: 'c2desc', tag: 'WEB3', href: '/services#dapp' },
  {
    index: '03',
    titleKey: 'c3title',
    descKey: 'c3desc',
    tag: 'SAAS',
    href: '/services#saas-product',
  },
  { index: '04', titleKey: 'c4title', descKey: 'c4desc', tag: 'SAAS', href: '/services#mvp' },
  { index: '05', titleKey: 'c5title', descKey: 'c5desc', tag: 'IT', href: '/services#uiux' },
  { index: '06', titleKey: 'c6title', descKey: 'c6desc', tag: 'IT', href: '/services#mobile' },
] as const

export function WhatWeBuild() {
  const t = useTranslations('home.what')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })

  return (
    <section id="what" ref={ref} className="relative py-24">
      <CodeSnippetDecor variant="solidity" position="bottom-right" />
      <Container>
        {/* Heading row */}
        <motion.div
          className="mb-16 flex flex-col gap-2 md:flex-row md:items-end md:justify-between"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : fadeUp}
          transition={defaultTransition}
        >
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">
              {t('eyebrow')}
            </p>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">{t('heading')}</h2>
          </div>
          <p className="max-w-xs text-end text-sm text-fg-muted md:pb-1">{t('subhead')}</p>
        </motion.div>

        {/* Service index */}
        <motion.div
          className="divide-y divide-border/60"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : staggerFast}
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.index}
              variants={reducedMotion ? {} : fadeUp}
              transition={defaultTransition}
            >
              <Link
                href={service.href as '/services'}
                className="group flex items-center gap-6 py-5 transition-colors duration-200 md:gap-10"
              >
                {/* Index */}
                <span className="w-8 shrink-0 font-mono text-xs text-fg-subtle transition-colors duration-200 group-hover:text-accent">
                  {service.index}
                </span>

                {/* Name */}
                <span className="flex-1 text-lg font-semibold text-foreground transition-colors duration-200 group-hover:text-accent md:text-xl">
                  {t(service.titleKey as 'c1title')}
                </span>

                {/* Category tag */}
                <span className="hidden shrink-0 font-mono text-xs text-fg-subtle md:block">
                  {service.tag}
                </span>

                {/* Description */}
                <span className="hidden max-w-xs flex-1 text-sm text-fg-muted md:block">
                  {t(service.descKey as 'c1desc')}
                </span>

                {/* Arrow */}
                <ArrowRight
                  size={16}
                  className="shrink-0 text-fg-subtle transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer link */}
        <motion.div
          className="mt-10 text-end"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : fadeUp}
          transition={{ ...defaultTransition, delay: 0.4 }}
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 py-2 font-mono text-xs uppercase tracking-widest text-fg-subtle transition-colors duration-200 hover:text-accent"
          >
            View all services
            <ArrowRight
              size={13}
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </motion.div>
      </Container>
    </section>
  )
}
