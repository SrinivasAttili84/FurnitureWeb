import type { Availability, Product, Variant } from './types.ts'

const RANK: Record<Availability, number> = { in_stock: 3, low_stock: 2, preorder: 1, out_of_stock: 0 }

/** Availability of one sellable variant. Reserved units are not available to other buyers. */
export function variantAvailability(variant: Variant): Availability {
  if (variant.status === 'discontinued') return 'out_of_stock'
  const free = variant.stock.onHand - variant.stock.reserved
  if (free <= 0) return variant.stock.allowBackorder ? 'preorder' : 'out_of_stock'
  if (free <= variant.stock.reorderPoint) return 'low_stock'
  return 'in_stock'
}

/**
 * Availability for a product. With a variant id, that variant only. Otherwise the best
 * availability across active variants, so a listing can say "in stock" if any option is.
 */
export function productAvailability(product: Pick<Product, 'variants'>, variantId?: string): Availability {
  if (variantId) {
    const variant = product.variants.find((item) => item.id === variantId)
    return variant ? variantAvailability(variant) : 'out_of_stock'
  }
  let best: Availability = 'out_of_stock'
  for (const variant of product.variants) {
    const status = variantAvailability(variant)
    if (RANK[status] > RANK[best]) best = status
  }
  return best
}

/** Earliest restock date across variants that are out of stock, if any is known. */
export function nextRestockDate(product: Pick<Product, 'variants'>): string | undefined {
  const dates = product.variants
    .filter((variant) => variantAvailability(variant) !== 'in_stock' && variant.stock.restockDate)
    .map((variant) => variant.stock.restockDate as string)
    .sort()
  return dates[0]
}
