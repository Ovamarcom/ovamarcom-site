'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ShieldCheck, Zap, Globe } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp, stagger, defaultTransition } from '@/lib/motion'
import { Container } from '@/components/layout/Container'
import { CodeSnippetDecor } from '@/components/decor/CodeSnippetDecor'

const PILLARS = [
  { key: 'speed', Icon: Zap },
  { key: 'security', Icon: ShieldCheck },
  { key: 'global', Icon: Globe },
] as const

export function WhyUs() {
  const t = useTranslations('home.why')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="why" ref={ref} className="relative py-24">
      <CodeSnippetDecor variant="react" position="bottom-left" />
      <Container>
        <div className="grid items-center gap-16 md:grid-cols-2">
          {/* Left — heading block */}
          <motion.div
            initial={reducedMotion ? false : 'hidden'}
            animate={inView ? 'visible' : 'hidden'}
            variants={reducedMotion ? {} : fadeUp}
            transition={defaultTransition}
          >
            <p className="mb-3 text-sm uppercase tracking-widest text-accent">{t('eyebrow')}</p>
            <h2 className="mb-6 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
              {t('heading')}
            </h2>
            <p className="text-lg leading-relaxed text-fg-muted">{t('body')}</p>
          </motion.div>

          {/* Right — pillars */}
          <motion.ul
            className="space-y-6"
            initial={reducedMotion ? false : 'hidden'}
            animate={inView ? 'visible' : 'hidden'}
            variants={reducedMotion ? {} : stagger}
          >
            {PILLARS.map(({ key, Icon }) => (
              <motion.li
                key={key}
                className="card-hover flex gap-5 rounded-2xl border border-border bg-bg-elevated p-6"
                variants={reducedMotion ? {} : fadeUp}
                transition={defaultTransition}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                  <Icon size={20} className="text-accent" />
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-foreground">
                    {t(`pillars.${key}.title`)}
                  </h3>
                  <p className="text-sm text-fg-muted">{t(`pillars.${key}.body`)}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </Container>
    </section>
  )
}
