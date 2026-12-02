import type { Pricing, Product, Variant, VariantOption } from './types.ts'

/** Whether the discount on a price is in force at the given moment. */
export function isDiscountActive(pricing: Pricing, at: Date = new Date()): boolean {
  const discount = pricing.discount
  if (!discount) return false
  if (discount.startsAt && at < new Date(discount.startsAt)) return false
  if (discount.endsAt && at > new Date(discount.endsAt)) return false
  return true
}

/** Price after discount but before variant deltas, in paise. Never negative. */
export function discountedPriceMinor(basePriceMinor: number, pricing: Pricing, at: Date = new Date()): number {
  if (!isDiscountActive(pricing, at) || !pricing.discount) return basePriceMinor
  const { type, value } = pricing.discount
  if (type === 'percent') return Math.max(0, Math.round(basePriceMinor * (1 - value / 100)))
  return Math.max(0, basePriceMinor - value)
}

/**
 * Selling price for a configured variant, in paise.
 * Order: variant override (if set) or list price, plus option deltas, then discount.
 */
export function effectivePriceMinor(
  product: Pick<Product, 'pricing' | 'variantOptions'>,
  variant: Pick<Variant, 'optionIds' | 'priceOverrideMinor'> | undefined,
  at: Date = new Date(),
): number {
  const optionIds = new Set(variant?.optionIds ?? [])
  const deltas = product.variantOptions
    .filter((option: VariantOption) => optionIds.has(option.id))
    .reduce((sum, option) => sum + option.priceDeltaMinor, 0)
  const base = variant?.priceOverrideMinor ?? product.pricing.listPriceMinor + deltas
  return discountedPriceMinor(base, product.pricing, at)
}

/** Whole-percent saving against the list price, for "Save 15%" badges. Zero when there is no saving. */
export function savingPercent(listPriceMinor: number, salePriceMinor: number): number {
  if (listPriceMinor <= 0 || salePriceMinor >= listPriceMinor) return 0
  return Math.round(((listPriceMinor - salePriceMinor) / listPriceMinor) * 100)
}
