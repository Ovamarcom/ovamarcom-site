'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import { Container } from '@/components/layout/Container'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const TESTIMONIAL_COUNT = 4
const ROTATION_MS = 6000

export function Testimonial() {
  const t = useTranslations('testimonial')
  const reducedMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIAL_COUNT)
    }, ROTATION_MS)
    return () => clearInterval(interval)
  }, [paused])

  return (
    <section
      id="testimonial"
      className="py-24 md:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Client testimonials"
    >
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex justify-center text-accent">
            <Quote className="size-8" aria-hidden="true" />
          </div>

          <div className="relative min-h-[200px] md:min-h-[240px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reducedMotion ? 0 : -12 }}
                transition={{ duration: reducedMotion ? 0 : 0.5, ease: 'easeOut' }}
                className="text-center"
              >
                <p className="text-xl font-medium italic leading-relaxed text-foreground md:text-2xl">
                  &ldquo;{t(`items.${index}.quote` as `items.0.quote`)}&rdquo;
                </p>
                <footer className="mt-8 not-italic">
                  <cite className="font-medium not-italic text-foreground">
                    — {t(`items.${index}.author` as `items.0.author`)}
                  </cite>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div
            className="mt-12 flex justify-center gap-2"
            role="tablist"
            aria-label="Select testimonial"
          >
            {Array.from({ length: TESTIMONIAL_COUNT }).map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={`Show testimonial ${i + 1}`}
                aria-selected={index === i}
                role="tab"
              >
                <span
                  className={cn(
                    'h-2 rounded-full transition-all duration-300',
                    index === i ? 'w-6 bg-accent' : 'w-2 bg-border hover:bg-fg-muted',
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
