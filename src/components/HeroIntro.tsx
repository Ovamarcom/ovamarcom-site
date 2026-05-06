'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import Image from 'next/image'
import { BRAND } from '@/lib/constants'
import { AmbientCodeFlow } from '@/components/hero/AmbientCodeFlow'

type Phase = 'enter' | 'reveal' | 'exit' | 'done'

export function HeroIntro({ onDone }: { onDone: () => void }) {
  const reducedMotion = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('enter')
  const [showSubtitle, setShowSubtitle] = useState(false)

  useEffect(() => {
    if (reducedMotion) {
      onDone()
      return
    }

    const t1 = setTimeout(() => setPhase('reveal'), 400)
    const t2 = setTimeout(() => setShowSubtitle(true), 900)
    const t3 = setTimeout(() => setPhase('exit'), 1800)
    const t4 = setTimeout(() => {
      setPhase('done')
      onDone()
    }, 2200)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
    }
  }, [reducedMotion, onDone])

  if (phase === 'done' || reducedMotion) return null

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="hero-intro"
        className="fixed inset-0 z-[9998] flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: 'rgb(10 10 10)' }}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      >
        {/* Blueprint grid */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(215,70,40,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(215,70,40,0.04) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Ambient code river */}
        <AmbientCodeFlow columns={5} className="pointer-events-none absolute inset-0" />

        {/* Center reveal */}
        <div className="relative flex flex-col items-center gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.88, filter: 'blur(10px)' }}
            animate={
              phase === 'reveal' || phase === 'exit'
                ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
                : { opacity: 0, scale: 0.88, filter: 'blur(10px)' }
            }
            transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <Image
              src="/logo.png"
              alt="Ovamarcom"
              width={420}
              height={120}
              priority
              quality={100}
              style={{ height: '100px', width: 'auto' }}
            />
          </motion.div>

          <AnimatePresence>
            {showSubtitle && (
              <motion.p
                key="subtitle"
                className="font-mono text-xs uppercase tracking-widest text-fg-muted"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                {BRAND.subTagline}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Vermilion corner accent */}
        <div
          className="pointer-events-none absolute bottom-8 end-8 size-1.5 rounded-full"
          style={{ backgroundColor: '#D74628' }}
        />
      </motion.div>
    </AnimatePresence>
  )
}
