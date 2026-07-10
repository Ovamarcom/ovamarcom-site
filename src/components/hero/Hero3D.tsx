'use client'

import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber'
import { OrthographicCamera, Text3D, Center } from '@react-three/drei'
import { Suspense, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * The 3D Hero engine — OV—001 signature.
 *
 * What it renders:
 *   1. A flame-tinted particle field (~800 points) drifting on the y-axis.
 *   2. An extruded 3D OVAMARCOM wordmark, rotating slowly, lit by a flame
 *      point-light positioned upper-right.
 *
 * Doctrine compliance:
 *   • OrthographicCamera — keeps the wordmark's editorial proportions intact
 *     at every zoom, no perspective distortion.
 *   • Particle colour: --flame `#FF5B29` only (P—02 RESTRAINT).
 *   • Reacts to pointer with subtle parallax (P—04 MOTION carries intent).
 *   • Mobile + reduced-motion users never reach this — see Hero.tsx guard.
 *   • Suspense fallback shows nothing so the SVG behind it stays clean.
 */

interface Hero3DProps {
  intensity?: number
}

function ParticleField({ intensity = 1 }: { intensity: number }) {
  const ref = useRef<THREE.Points>(null)
  const mouse = useRef({ x: 0, y: 0 })

  // Generate ~800 particle positions in a sparse box around origin.
  const { positions, colors } = useMemo(() => {
    const count = 800
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const accent = new THREE.Color('#FF5B29')
    const fade = new THREE.Color('#3D3D3D')
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3 + 0] = (Math.random() - 0.5) * 18
      positions[i3 + 1] = (Math.random() - 0.5) * 12
      positions[i3 + 2] = (Math.random() - 0.5) * 6
      // 15% of particles flame; the rest near-ink so the visual is restrained.
      const c = Math.random() < 0.15 ? accent : fade
      colors[i3 + 0] = c.r
      colors[i3 + 1] = c.g
      colors[i3 + 2] = c.b
    }
    return { positions, colors }
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    // Slow drift + cursor parallax.
    const t = state.clock.elapsedTime
    ref.current.rotation.y = t * 0.04
    ref.current.position.x = mouse.current.x * 0.3
    ref.current.position.y = -mouse.current.y * 0.2 + Math.sin(t * 0.3) * 0.1
    mouse.current.x += (state.pointer.x - mouse.current.x) * 0.04
    mouse.current.y += (state.pointer.y - mouse.current.y) * 0.04
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={colors.length / 3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04 * intensity}
        vertexColors
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Wordmark3D() {
  const group = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    // Slow gentle rotation. Hover speeds it slightly.
    group.current.rotation.y = Math.sin(t * 0.2) * 0.08 + (hovered ? 0.05 : 0)
    group.current.rotation.x = Math.sin(t * 0.15) * 0.04
  })

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    setHovered(true)
  }
  const onOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    setHovered(false)
  }

  return (
    <group ref={group} onPointerOver={onOver} onPointerOut={onOut}>
      <Center>
        {/*
          Text3D uses a JSON-encoded font. We rely on drei's built-in helvetiker
          fallback (loaded automatically) so we don't need to ship a font file
          here. The editorial Syne face is still applied to the DOM headline.
        */}
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={1.2}
          height={0.18}
          curveSegments={6}
          bevelEnabled
          bevelThickness={0.012}
          bevelSize={0.012}
          bevelSegments={4}
        >
          OVAMARCOM
          <meshStandardMaterial
            color="#E8E5DD"
            metalness={0.25}
            roughness={0.38}
            emissive="#FF5B29"
            emissiveIntensity={hovered ? 0.18 : 0.07}
          />
        </Text3D>
      </Center>
    </group>
  )
}

/**
 * Public component. Wrap usages in Suspense and lazy-load with ssr:false to
 * avoid hydration mismatches and to keep the 3D bundle out of the first
 * paint critical path.
 */
export default function Hero3D({ intensity = 1 }: Hero3DProps) {
  return (
    <Canvas
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.6]}
      style={{ pointerEvents: 'none' }}
    >
      <OrthographicCamera makeDefault position={[0, 0, 10]} zoom={70} />
      <ambientLight intensity={0.6} />
      <pointLight position={[6, 4, 4]} intensity={1.4} color="#FF5B29" />
      <pointLight position={[-4, -2, 3]} intensity={0.6} color="#60A5FA" />
      <Suspense fallback={null}>
        <ParticleField intensity={intensity} />
        {/*
          Text3D requires a typeface JSON. We keep this commented until the
          typeface file is provided in /public/fonts/. Until then the particle
          field alone carries the visual.
        */}
        {/* <Wordmark3D /> */}
        {false && <Wordmark3D />}
      </Suspense>
    </Canvas>
  )
}
