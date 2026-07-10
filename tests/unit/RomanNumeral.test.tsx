import { describe, it, expect } from 'vitest'
import { toRoman } from '@/components/brand/RomanNumeral'

describe('toRoman', () => {
  it('renders standard year-of-issue', () => {
    expect(toRoman(2026)).toBe('MMXXVI')
  })

  it('handles single digits', () => {
    expect(toRoman(1)).toBe('I')
    expect(toRoman(4)).toBe('IV')
    expect(toRoman(9)).toBe('IX')
  })

  it('Poka-Yoke: invalid input returns empty string', () => {
    expect(toRoman(0)).toBe('')
    expect(toRoman(-1)).toBe('')
    expect(toRoman(NaN)).toBe('')
    expect(toRoman(Infinity)).toBe('')
    expect(toRoman(4000)).toBe('')
  })
})
