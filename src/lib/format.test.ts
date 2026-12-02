import { describe, expect, it } from 'vitest'
import { formatPrice } from './format'

describe('formatPrice', () => {
  it('formats paise as INR without decimals', () => {
    expect(formatPrice(3_990_000)).toContain('39,900')
    expect(formatPrice(3_990_000)).toContain('₹')
  })
})
