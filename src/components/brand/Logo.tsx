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

// logo.png: 1260×360 → aspect ratio 3.5
const ASPECT_RATIO = 3.5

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
