'use client'

import { useEffect, useRef } from 'react'

/**
 * Flame Cursor — SIG-07.
 *
 * Replaces the old `CustomCursor.tsx` whose `querySelectorAll` ran once at
 * mount and missed every element inserted later (CommandPalette items,
 * MobileNav links, dynamic content). This version uses event delegation on
 * `document` so any future link/button automatically participates.
 *
 * Doctrine spec:
 *   - 10px flame circle by default
 *   - morphs to 32px rotated square on `[data-magnetic="true"], a, button`
 *   - 12ms-feel lerp via RAF (0.22 factor)
 *   - mix-blend-mode: difference so it reads on every background
 *   - disabled on touch + reduced-motion (Poka-Yoke)
 */
export function FlameCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const target = useRef({ x: -100, y: -100 })
  const current = useRef({ x: -100, y: -100 })
  const hovering = useRef(false)
  const rafId = useRef<number | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) {
      document.documentElement.classList.remove('has-custom-cursor')
      return
    }
    document.documentElement.classList.add('has-custom-cursor')

    const dot = dotRef.current
    if (!dot) return

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX
      target.current.y = e.clientY
    }

    // Event delegation: any matching element anywhere in the document.
    const isHoverable = (el: Element | null): boolean => {
      if (!el || el === document.body) return false
      const tag = el.tagName.toLowerCase()
      if (tag === 'a' || tag === 'button') return true
      if (el.getAttribute?.('role') === 'button') return true
      if (el.getAttribute?.('data-magnetic') === 'true') return true
      return false
    }

    const onOver = (e: MouseEvent) => {
      const el = e.target as Element | null
      hovering.current = Boolean(el?.closest?.('a, button, [role="button"], [data-magnetic="true"]'))
    }

    const tick = () => {
      // 0.22 factor ≈ 12ms feel at 60fps.
      current.current.x += (target.current.x - current.current.x) * 0.22
      current.current.y += (target.current.y - current.current.y) * 0.22
      dot.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0)`
      if (hovering.current) {
        if (!dot.classList.contains('cursor-hovering')) dot.classList.add('cursor-hovering')
      } else if (dot.classList.contains('cursor-hovering')) {
        dot.classList.remove('cursor-hovering')
      }
      rafId.current = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    rafId.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      if (rafId.current !== null) cancelAnimationFrame(rafId.current)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [])

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
}
