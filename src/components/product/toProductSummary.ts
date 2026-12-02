import type { Product, ProductSummary } from '@/types/domain'

/** Projects a full product into the snapshot stored in cart and wishlist. */
export function toProductSummary(product: Product): ProductSummary {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    priceMinor: product.priceMinor,
    image: product.image,
    inStock: product.inStock,
    hasOptions: product.colours.length > 0 || product.sizes.length > 0,
  }
}
