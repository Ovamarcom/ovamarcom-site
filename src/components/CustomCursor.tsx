'use client'

import { useEffect, useRef } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const positionRef = useRef({ x: -100, y: -100 })
  const targetRef = useRef({ x: -100, y: -100 })
  const rafRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    const hoverMQ = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!hoverMQ.matches) return
    const rmMQ = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (rmMQ.matches) return

    const handleMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
    }

    const enter = () => dotRef.current?.classList.add('cursor-hovering')
    const leave = () => dotRef.current?.classList.remove('cursor-hovering')

    const tick = () => {
      const lerp = 0.18
      positionRef.current.x += (targetRef.current.x - positionRef.current.x) * lerp
      positionRef.current.y += (targetRef.current.y - positionRef.current.y) * lerp
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${positionRef.current.x}px, ${positionRef.current.y}px, 0)`
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    const hoverables = document.querySelectorAll(
      'a, button, [role="button"], input, textarea, select',
    )
    hoverables.forEach((el) => {
      el.addEventListener('mouseenter', enter)
      el.addEventListener('mouseleave', leave)
    })
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      hoverables.forEach((el) => {
        el.removeEventListener('mouseenter', enter)
        el.removeEventListener('mouseleave', leave)
      })
      if (rafRef.current !== undefined) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
}
