import Image from 'next/image'
import { cn } from '@/lib/utils'

type LogoProps = {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  priority?: boolean
}

const SIZE_MAP = {
  sm: 28,
  md: 40,
  lg: 72,
  xl: 120,
} as const

// Real source: https://ovamarcom.tech/wp-content/uploads/2024/03/MARCOMV1.png
// Dimensions: 360×90 → aspect ratio 4.0
const REAL_WIDTH = 360
const REAL_HEIGHT = 90
const ASPECT_RATIO = REAL_WIDTH / REAL_HEIGHT // 4.0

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
      style={{ height: `${height}px`, width: 'auto' }}
    />
  )
}
