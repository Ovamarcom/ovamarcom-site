'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useMediaQuery } from '@/hooks/useMediaQuery'

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const posRef = useRef({ x: -100, y: -100 })
  const targetRef = useRef({ x: -100, y: -100 })
  const rafRef = useRef<number | null>(null)
  const reducedMotion = useReducedMotion()
  const isTouch = useMediaQuery('(pointer: coarse)')

  const active = !isTouch && !reducedMotion

  useEffect(() => {
    if (!active) return

    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [role="button"], [data-cursor="hover"]')) {
        dotRef.current?.classList.add('cursor-hovering')
      }
    }

    const onOut = () => {
      dotRef.current?.classList.remove('cursor-hovering')
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseout', onOut, { passive: true })

    const LERP = 0.18
    const tick = () => {
      const dx = targetRef.current.x - posRef.current.x
      const dy = targetRef.current.y - posRef.current.y
      posRef.current.x += dx * LERP
      posRef.current.y += dy * LERP

      if (dotRef.current) {
        const x = posRef.current.x
        const y = posRef.current.y
        dotRef.current.style.transform = `translate(calc(${x}px - 50%), calc(${y}px - 50%))`
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [active])

  if (!active) return null

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
}
