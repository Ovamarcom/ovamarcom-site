'use client' // needs browser APIs: mouse events, matchMedia

import { useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const posRef = useRef({ x: -100, y: -100 })
  const rafRef = useRef<number | null>(null)
  const [hovered, setHovered] = useState(false)
  const isTouch = useMediaQuery('(pointer: coarse)')
  const reducedMotion = useReducedMotion()

  const active = !isTouch && !reducedMotion

  useEffect(() => {
    if (!active) return

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY }
    }

    const onHoverIn = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [data-cursor="hover"]')) {
        setHovered(true)
      }
    }

    const onHoverOut = () => setHovered(false)

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onHoverIn)
    document.addEventListener('mouseout', onHoverOut)

    const tick = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px)`
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onHoverIn)
      document.removeEventListener('mouseout', onHoverOut)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [active])

  if (!active) return null

  return (
    <>
      <style>{`body { cursor: none; }`}</style>
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed start-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/60 transition-[width,height] duration-fast will-change-transform"
        style={{
          width: hovered ? 32 : 8,
          height: hovered ? 32 : 8,
          transitionTimingFunction: 'var(--ease-out-expo)',
        }}
      />
    </>
  )
}
