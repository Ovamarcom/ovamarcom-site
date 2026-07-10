import { cn } from '@/lib/utils'

interface RomanNumeralProps {
  value: number
  className?: string
}

const TABLE: ReadonlyArray<readonly [number, string]> = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
]

function toRoman(n: number): string {
  if (!Number.isFinite(n) || n <= 0 || n > 3999) return ''
  let value = Math.floor(n)
  let result = ''
  for (const [v, sym] of TABLE) {
    while (value >= v) {
      result += sym
      value -= v
    }
  }
  return result
}

/**
 * SIG-03 — Roman numeral display, mono uppercase.
 * Used for protocol indices, footer year (MMXXVI), index lists.
 * Falls back to nothing if the input is invalid (Poka-Yoke: no NaN reaches the DOM).
 */
export function RomanNumeral({ value, className }: RomanNumeralProps) {
  const roman = toRoman(value)
  if (!roman) return null
  return (
    <span
      className={cn('font-mono uppercase tracking-meta', className)}
      aria-label={`Roman ${value}`}
    >
      {roman}
    </span>
  )
}

export { toRoman }
