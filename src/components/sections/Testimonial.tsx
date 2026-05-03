'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Quote } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { scaleIn, defaultTransition } from '@/lib/motion'
import { Container } from '@/components/layout/Container'
import { testimonials } from '@/data/testimonials'

export function Testimonial() {
  const t = useTranslations('home.testimonial')
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  const featured = testimonials[0]
  if (!featured) return null

  return (
    <section id="testimonial" ref={ref} className="py-24">
      <Container>
        <motion.figure
          className="mx-auto max-w-3xl rounded-2xl border border-border bg-bg-elevated p-10 text-center"
          initial={reducedMotion ? false : 'hidden'}
          animate={inView ? 'visible' : 'hidden'}
          variants={reducedMotion ? {} : scaleIn}
          transition={defaultTransition}
        >
          <Quote size={32} className="mx-auto mb-6 text-accent" aria-hidden="true" />

          <blockquote className="mb-8 text-xl font-medium leading-relaxed text-foreground md:text-2xl">
            &ldquo;{featured.quote}&rdquo;
          </blockquote>

          <figcaption className="flex flex-col items-center gap-1">
            {featured.avatarUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={featured.avatarUrl}
                alt={featured.name}
                className="mb-3 h-10 w-10 rounded-full object-cover"
              />
            )}
            <span className="font-semibold text-foreground">{featured.name}</span>
            <span className="text-sm text-fg-muted">
              {featured.role}
              {featured.company && (
                <>
                  {' '}
                  &mdash; <span className="text-fg-subtle">{featured.company}</span>
                </>
              )}
            </span>
          </figcaption>
        </motion.figure>

        {/* TODO: REPLACE WITH REAL TESTIMONIALS — add carousel when >1 testimonial */}
        {testimonials.length === 1 && (
          <p className="mt-6 text-center text-sm text-fg-subtle">{t('cta')}</p>
        )}
      </Container>
    </section>
  )
}
