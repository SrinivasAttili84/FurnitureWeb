import { describe, expect, it } from 'vitest'
import { computeOrderTotals } from './totals'

describe('computeOrderTotals', () => {
  it('adds shipping to subtotal less discount', () => {
    const totals = computeOrderTotals({ subtotalMinor: 1_000_000, discountMinor: 100_000, shippingMinor: 49_900 })
    expect(totals.totalMinor).toBe(949_900)
  })

  it('caps the discount at the subtotal', () => {
    const totals = computeOrderTotals({ subtotalMinor: 50_000, discountMinor: 90_000 })
    expect(totals.discountMinor).toBe(50_000)
    expect(totals.totalMinor).toBe(0)
  })

  it('leaves shipping undefined until a PIN code is known', () => {
    const totals = computeOrderTotals({ subtotalMinor: 200_000 })
    expect(totals.shippingMinor).toBeUndefined()
    expect(totals.totalMinor).toBe(200_000)
  })
})
