'use client' // R3F requires client context

import dynamic from 'next/dynamic'

// Lazy-loaded R3F canvas — placeholder for Prompt 2 hero scene
const Canvas = dynamic(() => import('@react-three/fiber').then((m) => m.Canvas), { ssr: false })

export function SceneShell() {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas>
        {/* TODO: hero scene added in Prompt 2 */}
        <ambientLight intensity={0.5} />
      </Canvas>
    </div>
  )
}
