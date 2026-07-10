'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const STORAGE_KEY = 'ova-cinema-played'
const ESCAPE_HATCH_MS = 3000 // hard ceiling — no overlay lives longer than 3s

/**
 * Cinematic page-load sequence — ~1.4s total.
 *
 * Poka-Yoke: starts CLOSED on SSR so the page is visible from the first
 * paint on HTTPS even if JS is slow. Opens only after client hydration
 * confirms a fresh visit, then runs the four-stage choreography:
 *
 *   0–350ms : black canvas + meta eyebrow fade-in
 *   350–850ms: OVAMARCOM wordmark stagger-reveals (Syne)
 *   850–1400ms: hairline draws, sub-meta appears
 *   1400ms+  : splash fades, sessionStorage flag stored
 *
 * Guarantees:
 *   • Never renders on SSR — first paint always shows the real page.
 *   • Plays once per session via sessionStorage.
 *   • Skipped entirely for prefers-reduced-motion.
 *   • 3-second escape hatch — if anything goes wrong, splash still dies.
 */
export function CinematicLoad() {
  // Critical: false on SSR. Page is visible immediately on HTTPS.
  const [armed, setArmed] = useState(false)
  const [phase, setPhase] = useState<0 | 1 | 2>(0)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const played = window.sessionStorage.getItem(STORAGE_KEY) === '1'
    if (reduce || played) return

    // Only now — after hydration — do we let the splash appear.
    setArmed(true)

    const t1 = window.setTimeout(() => setPhase(1), 350)
    const t2 = window.setTimeout(() => setPhase(2), 850)
    const t3 = window.setTimeout(() => {
      setArmed(false)
      window.sessionStorage.setItem(STORAGE_KEY, '1')
    }, 1400)

    // Escape hatch — if any of the above stall, force-close.
    const safety = window.setTimeout(() => {
      setArmed(false)
      window.sessionStorage.setItem(STORAGE_KEY, '1')
    }, ESCAPE_HATCH_MS)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
      window.clearTimeout(safety)
    }
  }, [])

  const word = 'OVAMARCOM'

  return (
    <AnimatePresence>
      {armed ? (
        <motion.div
          key="cinema"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-background"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-3">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 1 ? 1 : 0 }}
              transition={{ duration: 0.25 }}
              className="font-mono text-eyebrow uppercase text-fg-subtle"
            >
              {'// OV — 001 · MMXXVI'}
            </motion.span>
            <div
              className="font-display font-extrabold tracking-tightest text-foreground"
              style={{ fontSize: 'clamp(36px, 7vw, 88px)', lineHeight: 1 }}
            >
              {word.split('').map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{
                    opacity: phase >= 1 ? 1 : 0,
                    y: phase >= 1 ? 0 : 12,
                  }}
                  transition={{
                    duration: 0.22,
                    delay: 0.04 * i,
                    ease: [0.2, 0.8, 0.2, 1],
                  }}
                  style={{ display: 'inline-block' }}
                >
                  {ch}
                </motion.span>
              ))}
              {/* SIG-02 — flame square period */}
              <motion.span
                aria-hidden
                className="ms-2 inline-block bg-flame align-baseline"
                style={{ width: 12, height: 12, transform: 'translateY(-2px)' }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: phase >= 1 ? 1 : 0,
                  scale: phase >= 1 ? 1 : 0,
                }}
                transition={{
                  duration: 0.25,
                  delay: 0.04 * word.length + 0.05,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
              />
            </div>
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: phase >= 2 ? 220 : 0 }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              className="mt-2 block h-px bg-border-strong"
            />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 2 ? 1 : 0 }}
              transition={{ duration: 0.22 }}
              className="font-mono text-eyebrow uppercase text-fg-faint"
            >
              Engineering Doctrine · London
            </motion.span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
