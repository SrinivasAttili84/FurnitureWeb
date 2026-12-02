import { z } from 'zod'
import { appConfig } from '@/config/app.config'
import type { CartLine } from './cartSlice'
import type { ProductSummary } from '@/types/domain'

/**
 * Persisted shopping state is untrusted when it comes back from localStorage. Every stored record
 * is parsed against these schemas, and anything that does not match is dropped. Only cart lines,
 * the coupon code and wishlist summaries are stored. Addresses, tokens and payment data never are.
 */

const MAX_LINES = 50
const MAX_WISHLIST = 100
const MAX_PRICE_MINOR = 100_000_000_00

const safeImage = z
  .string()
  .max(500)
  .refine((value) => (value.startsWith('/') && !value.startsWith('//')) || value.startsWith('https://'), 'Unsafe image URL')

const id = z.string().min(1).max(120)
const label = z.string().max(120)

const cartLineSchema = z.object({
  key: id,
  productId: id,
  slug: z.string().min(1).max(160),
  name: z.string().min(1).max(200),
  image: safeImage,
  colourId: id.optional(),
  colourLabel: label.optional(),
  sizeId: id.optional(),
  sizeLabel: label.optional(),
  unitPriceMinor: z.number().int().min(0).max(MAX_PRICE_MINOR),
  quantity: z.number().int().min(1).max(appConfig.cartMaxQuantity),
})

const couponSchema = z.object({
  code: z.string().regex(/^[A-Z0-9]{3,20}$/),
  label: z.string().max(200),
})

/** The coupon is checked on its own below, so a bad coupon never discards the cart lines. */
const cartSchema = z.object({
  lines: z.array(z.unknown()).max(MAX_LINES * 2),
  coupon: z.unknown().optional(),
})

const wishlistItemSchema = z.object({
  id,
  slug: z.string().min(1).max(160),
  name: z.string().min(1).max(200),
  priceMinor: z.number().int().min(0).max(MAX_PRICE_MINOR),
  image: safeImage,
  inStock: z.boolean(),
  hasOptions: z.boolean().default(false),
})

const wishlistSchema = z.object({
  items: z.array(z.unknown()).max(MAX_WISHLIST * 2),
})

/** Rebuilds the cart from storage. Invalid lines are dropped, and keys must match their parts. */
export function sanitiseCartState(raw: unknown): { lines: CartLine[]; coupon: { code: string; label: string } | null } {
  const parsed = cartSchema.safeParse(raw)
  if (!parsed.success) return { lines: [], coupon: null }

  const lines: CartLine[] = []
  for (const candidate of parsed.data.lines) {
    const line = cartLineSchema.safeParse(candidate)
    if (!line.success) continue
    const expectedKey = `${line.data.productId}:${line.data.colourId ?? '-'}:${line.data.sizeId ?? '-'}`
    if (line.data.key !== expectedKey) continue
    if (lines.some((existing) => existing.key === expectedKey)) continue
    lines.push(line.data)
    if (lines.length >= MAX_LINES) break
  }

  const coupon = parsed.data.coupon ? couponSchema.safeParse(parsed.data.coupon) : null
  return { lines, coupon: coupon?.success ? coupon.data : null }
}

export function sanitiseWishlistState(raw: unknown): { items: ProductSummary[] } {
  const parsed = wishlistSchema.safeParse(raw)
  if (!parsed.success) return { items: [] }
  const items: ProductSummary[] = []
  const seen = new Set<string>()
  for (const candidate of parsed.data.items) {
    const item = wishlistItemSchema.safeParse(candidate)
    if (!item.success || seen.has(item.data.id)) continue
    seen.add(item.data.id)
    items.push(item.data)
    if (items.length >= MAX_WISHLIST) break
  }
  return { items }
}
