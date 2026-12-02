import { assetUrl } from '@/lib/assetUrl'
import type {
  Dimensions,
  ImageRole,
  Variant,
  VariantAxis,
  VariantOption,
  StockLevel,
  ProductImage,
  ReviewSummary,
} from '../types.ts'

/** Sample dates. Real products get these from the backend. */
export const SAMPLE_DATES = {
  launchedAt: '2026-06-01',
  createdAt: '2026-05-20',
  updatedAt: '2026-11-15',
} as const

/**
 * Placeholder image URLs. Files are not shipped with the samples; replace with the
 * real catalogue paths or CDN URLs when the image pipeline exists.
 */
export function imageSet(slug: string, shots: { role: ImageRole; alt: string }[]): ProductImage[] {
  return shots.map((shot, index) => ({
    id: `${slug}-img-${index + 1}`,
    url: assetUrl(`images/catalogue/${slug}/${index + 1}-${shot.role}.jpg`),
    alt: shot.alt,
    role: shot.role,
    sortOrder: index + 1,
  }))
}

export function stock(onHand: number, options: { reserved?: number; reorderPoint?: number; backorder?: boolean; restockDate?: string } = {}): StockLevel {
  return {
    onHand,
    reserved: options.reserved ?? 0,
    reorderPoint: options.reorderPoint ?? 3,
    allowBackorder: options.backorder ?? false,
    ...(options.restockDate ? { restockDate: options.restockDate } : {}),
  }
}

/** Option builder. Ids are derived from the slug, axis and key so they stay unique. */
export function option(
  slug: string,
  axis: VariantAxis,
  key: string,
  label: string,
  extra: { swatchHex?: string; priceDeltaMinor?: number } = {},
): VariantOption {
  return {
    id: `${slug}-${axis}-${key}`,
    axis,
    label,
    priceDeltaMinor: extra.priceDeltaMinor ?? 0,
    ...(extra.swatchHex ? { swatchHex: extra.swatchHex } : {}),
  }
}

export interface AxisSpec {
  axis: VariantAxis
  options: VariantOption[]
}

/**
 * Builds sellable variants as the cartesian product of the axes. SKUs are the style SKU
 * plus short option codes, so each combination is unique. `stockFor` sets stock per combo.
 * `dimensionsFor` supplies size-specific dimensions keyed by option id.
 */
export function variantsFor(
  styleSku: string,
  axes: AxisSpec[],
  stockFor: (optionIds: string[]) => StockLevel,
  dimensionsFor: Record<string, Dimensions> = {},
): Variant[] {
  const combos: string[][] = axes.reduce<string[][]>(
    (acc, spec) => acc.flatMap((combo) => spec.options.map((opt) => [...combo, opt.id])),
    [[]],
  )
  // Option ids are `${slug}-${axis}-${key}`. The key keeps SKUs unique even when two options share a last word.
  const keyFor = new Map<string, string>()
  for (const spec of axes) {
    for (const opt of spec.options) {
      keyFor.set(opt.id, opt.id.slice(opt.id.indexOf(`-${spec.axis}-`) + spec.axis.length + 2))
    }
  }
  return combos.map((optionIds) => {
    const code = optionIds.map((id) => keyFor.get(id)?.toUpperCase()).join('-')
    const size = optionIds.map((id) => dimensionsFor[id]).find((value) => value !== undefined)
    return {
      id: `${styleSku.toLowerCase()}-${optionIds.join('+')}`,
      sku: `${styleSku}-${code}`,
      optionIds,
      ...(size ? { dimensionsOverride: size } : {}),
      stock: stockFor(optionIds),
      status: 'active' as const,
    }
  })
}

/** Summary from a 1 to 5 star histogram. Average is rounded to one decimal place. */
export function reviewSummary(histogram: [number, number, number, number, number]): ReviewSummary {
  const count = histogram.reduce((sum, value) => sum + value, 0)
  const total = histogram.reduce((sum, value, index) => sum + value * (index + 1), 0)
  const average = count === 0 ? 0 : Math.round((total / count) * 10) / 10
  return { count, average, histogram }
}
