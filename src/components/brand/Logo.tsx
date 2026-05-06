import Image from 'next/image'
import { cn } from '@/lib/utils'

// Real source: https://ovamarcom.tech/wp-content/uploads/2024/03/MARCOMV1.png
// Dimensions: 360×90 → aspect ratio 4.0
const REAL_WIDTH = 360
const REAL_HEIGHT = 90
const ASPECT_RATIO = REAL_WIDTH / REAL_HEIGHT // 4.0

const SIZE_MAP = {
  sm: 28,
  md: 40,
  lg: 64,
  xl: 96,
  display: 160,
} as const

type Size = keyof typeof SIZE_MAP

type LogoProps = {
  size?: Size
  className?: string
  priority?: boolean
}

export function Logo({ size = 'md', className, priority = false }: LogoProps) {
  const height = SIZE_MAP[size]
  const width = Math.round(height * ASPECT_RATIO)

  return (
    <Image
      src="/logo.png"
      alt="Ovamarcom"
      width={width}
      height={height}
      priority={priority}
      quality={100}
      className={cn('object-contain', className)}
      style={{ height: `${height}px`, width: 'auto', objectFit: 'contain' }}
    />
  )
}
