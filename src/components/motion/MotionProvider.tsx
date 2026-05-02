'use client' // client component for motion context

import { createContext, useContext } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const MotionContext = createContext<{ reducedMotion: boolean }>({
  reducedMotion: false,
})

export function useMotionContext() {
  return useContext(MotionContext)
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion()

  return <MotionContext.Provider value={{ reducedMotion }}>{children}</MotionContext.Provider>
}
