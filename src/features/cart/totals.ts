import type { MinorUnits } from '@/types/domain'

export interface OrderTotals {
  subtotalMinor: MinorUnits
  discountMinor: MinorUnits
  shippingMinor: MinorUnits | undefined
  totalMinor: MinorUnits
}

/**
 * Display estimate of the order total. The discount is capped at the subtotal and the total is
 * never negative. Shipping is undefined until a PIN code is known. The server confirms the final figure.
 */
export function computeOrderTotals({
  subtotalMinor,
  discountMinor = 0,
  shippingMinor,
}: {
  subtotalMinor: MinorUnits
  discountMinor?: MinorUnits
  shippingMinor?: MinorUnits
}): OrderTotals {
  const discount = Math.min(Math.max(0, Math.round(discountMinor)), subtotalMinor)
  const total = subtotalMinor - discount + (shippingMinor ?? 0)
  return {
    subtotalMinor,
    discountMinor: discount,
    shippingMinor,
    totalMinor: Math.max(0, total),
  }
}
