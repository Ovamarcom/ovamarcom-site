'use client'

import { motion } from 'framer-motion'
import { Link } from '@/i18n/navigation'
import { ArrowRight } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { Container } from '@/components/layout/Container'

export default function NotFound() {
  const reducedMotion = useReducedMotion()

  const links = [
    { href: '/' as const, label: 'Home' },
    { href: '/services' as const, label: 'Services' },
    { href: '/store' as const, label: 'Store' },
    { href: '/contact' as const, label: 'Contact' },
  ]

  return (
    <main className="flex min-h-[90dvh] items-center">
      <Container>
        <div className="mx-auto max-w-xl">
          {/* 404 with brushstroke underline */}
          <div className="relative mb-12 inline-block">
            <motion.p
              className="font-mono text-[120px] font-semibold leading-none tracking-tight text-foreground md:text-[160px]"
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              404
            </motion.p>

            {/* Vermilion brushstroke under the number */}
            <svg
              viewBox="0 0 300 20"
              fill="none"
              className="absolute -bottom-2 start-0 w-full"
              aria-hidden="true"
            >
              <motion.path
                d="M 8 12 C 60 4, 140 4, 200 12 S 270 16, 292 8"
                stroke="#D74628"
                strokeWidth="8"
                strokeLinecap="round"
                initial={{ pathLength: reducedMotion ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 1.0, delay: 0.3, ease: [0.16, 1, 0.3, 1] }
                }
              />
            </svg>
          </div>

          <motion.h1
            className="mb-4 text-2xl font-semibold tracking-tight"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            This page doesn&apos;t exist.
          </motion.h1>

          <motion.p
            className="mb-12 max-w-sm text-fg-muted"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            The code is fine — just the URL. Pick a page below or head back home.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-3"
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.45 }}
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-fg-muted transition-all duration-200 hover:border-accent/30 hover:bg-bg-elevated hover:text-foreground"
              >
                {link.label}
                <ArrowRight
                  size={13}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </motion.div>
        </div>
      </Container>
    </main>
  )
}
