import { describe, expect, it } from 'vitest'
import { quoteShipping, validateCoupon, FREE_SHIPPING_ABOVE_MINOR } from './commerceRules'

describe('validateCoupon', () => {
  it('applies a percentage discount capped at five thousand rupees', () => {
    const result = validateCoupon('oak10', 10_000_000)
    expect(result.ok).toBe(true)
    if (result.ok) expect(result.quote.discountMinor).toBe(500_000)
  })

  it('rejects unknown codes', () => {
    const result = validateCoupon('NOPE', 100_000)
    expect(result.ok).toBe(false)
  })

  it('enforces the minimum spend', () => {
    const result = validateCoupon('WELCOME500', 500_000)
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.code).toBe('COUPON_MIN_NOT_MET')
  })
})

describe('quoteShipping', () => {
  it('makes standard delivery free at the threshold', () => {
    const quote = quoteShipping('500081', FREE_SHIPPING_ABOVE_MINOR, 'standard')
    expect(quote.feeMinor).toBe(0)
    expect(quote.freeShippingApplied).toBe(true)
  })

  it('never makes express delivery free', () => {
    const quote = quoteShipping('500081', 10_000_000, 'express')
    expect(quote.freeShippingApplied).toBe(false)
    expect(quote.feeMinor).toBeGreaterThan(0)
  })

  it('marks PIN codes starting with 9 as not serviceable', () => {
    expect(quoteShipping('900001', 100_000, 'standard').serviceable).toBe(false)
  })
})
