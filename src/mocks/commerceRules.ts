import type { CouponQuote, MinorUnits } from '@/types/domain'
import type { DeliveryMethod } from '@/constants/enums'

/**
 * Mock stand-in for the server's pricing rules. The real backend owns these rules. The client
 * only displays what the API returns and never recalculates a final total on its own.
 */

export const FREE_SHIPPING_ABOVE_MINOR: MinorUnits = 2_500_000
const STANDARD_FEE_MINOR: MinorUnits = 49_900
const EXPRESS_FEE_MINOR: MinorUnits = 149_900

interface CouponRule {
  label: string
  minSubtotalMinor: MinorUnits
  apply: (subtotalMinor: MinorUnits) => MinorUnits
}

const COUPONS: Record<string, CouponRule> = {
  OAK10: {
    label: '10% off your order (up to ₹5,000)',
    minSubtotalMinor: 0,
    apply: (subtotal) => Math.min(Math.round(subtotal * 0.1), 500_000),
  },
  WELCOME500: {
    label: '₹500 off orders above ₹10,000',
    minSubtotalMinor: 1_000_000,
    apply: () => 50_000,
  },
}

export type CouponResult =
  | { ok: true; quote: CouponQuote }
  | { ok: false; code: 'COUPON_INVALID' | 'COUPON_MIN_NOT_MET'; message: string }

export function validateCoupon(rawCode: string, subtotalMinor: MinorUnits): CouponResult {
  const code = rawCode.trim().toUpperCase()
  const rule = COUPONS[code]
  if (!rule) return { ok: false, code: 'COUPON_INVALID', message: 'This coupon code is not valid.' }
  if (subtotalMinor < rule.minSubtotalMinor) {
    return { ok: false, code: 'COUPON_MIN_NOT_MET', message: 'Your order does not meet the minimum for this coupon.' }
  }
  return { ok: true, quote: { code, label: rule.label, discountMinor: rule.apply(subtotalMinor) } }
}

export interface ShippingResult {
  serviceable: boolean
  etaDays: number
  feeMinor: MinorUnits
  freeShippingApplied: boolean
}

/** Delivery is unavailable for PIN codes that start with 9 in this mock. Standard is free above the threshold. */
export function quoteShipping(pinCode: string, subtotalMinor: MinorUnits, method: DeliveryMethod): ShippingResult {
  const serviceable = !pinCode.startsWith('9')
  if (method === 'express') {
    return { serviceable, etaDays: 2, feeMinor: EXPRESS_FEE_MINOR, freeShippingApplied: false }
  }
  const free = subtotalMinor >= FREE_SHIPPING_ABOVE_MINOR
  return { serviceable, etaDays: 4, feeMinor: free ? 0 : STANDARD_FEE_MINOR, freeShippingApplied: free }
}
