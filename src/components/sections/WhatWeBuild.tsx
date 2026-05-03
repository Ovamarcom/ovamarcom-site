'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { ArrowRight } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, scaleIn, stagger, defaultTransition } from '@/lib/motion'
import { Container } from '@/components/layout/Container'
import { services } from '@/data/services'

export function WhatWeBuild() {
  const t = useTranslations()
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="what" ref={ref} className="py-24">
      <Container>
        <motion.div
          className="mb-16 text-center"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : fadeUp}
          transition={defaultTransition}
        >
          <p className="mb-3 text-sm uppercase tracking-widest text-accent">
            {t('home.what.eyebrow')}
          </p>
          <h2 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            {t('home.what.heading')}
          </h2>
          <p className="mt-4 text-lg text-fg-muted">{t('home.what.subhead')}</p>
        </motion.div>

        <motion.div
          className="grid gap-6 md:grid-cols-3"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : stagger}
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.slug}
                className="group relative flex flex-col rounded-2xl border border-border bg-bg-elevated p-8 transition-colors duration-200 hover:border-accent/30"
                variants={reducedMotion ? {} : scaleIn}
                transition={defaultTransition}
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                  <Icon size={24} className="text-accent" />
                </div>

                <h3 className="mb-3 text-xl font-semibold text-foreground">{t(service.title)}</h3>
                <p className="mb-6 flex-1 text-fg-muted">{t(service.oneLiner)}</p>

                <ul className="mb-8 space-y-2">
                  {service.bullets.map((bulletKey) => (
                    <li key={bulletKey} className="flex items-start gap-2 text-sm text-fg-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {t(bulletKey)}
                    </li>
                  ))}
                </ul>

                <Link
                  href={service.href}
                  className="transition-gap inline-flex items-center gap-1.5 text-sm font-medium text-accent duration-200 hover:gap-2.5"
                >
                  {t('home.what.learnMore')}
                  <ArrowRight size={14} />
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </Container>
    </section>
  )
}
