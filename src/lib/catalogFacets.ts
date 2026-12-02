import type { ColourFamily, MaterialFamily, StockStatus } from '@/constants/enums'

/**
 * Pure helpers that turn raw product text into filterable facets. The API computes these
 * for every product, so the client never parses free text itself.
 */

const ENGINEERED = /veneer|mdf|engineered/i
const WOOD = /\b(solid|oak|walnut|ash|beech|pine|teak|wood)\b/i
const METAL = /steel|aluminium|aluminum|metal|iron/i
const LEATHER = /leather/i
const FABRIC = /bouclé|boucle|linen|velvet|fabric|upholster/i

/** Material families from one or more descriptive strings such as "Solid oak" or "Upholstered, linen". */
export function materialFamiliesFor(texts: (string | undefined)[]): MaterialFamily[] {
  const found = new Set<MaterialFamily>()
  for (const text of texts) {
    if (!text) continue
    if (ENGINEERED.test(text)) found.add('engineered')
    else if (WOOD.test(text)) found.add('wood')
    if (METAL.test(text)) found.add('metal')
    if (LEATHER.test(text)) found.add('leather')
    if (FABRIC.test(text)) found.add('fabric')
  }
  return [...found].sort()
}

/**
 * Colour family from a hex swatch. Uses HSL lightness and hue:
 * deep (dark browns), green (olive and sage), neutral (light oatmeal tones), warm (caramel and tans).
 */
export function colourFamilyFor(hex: string): ColourFamily {
  const { hue, lightness } = toHsl(hex)
  if (lightness < 0.3) return 'deep'
  if (hue >= 60 && hue <= 180) return 'green'
  if (lightness >= 0.7) return 'neutral'
  return 'warm'
}

export function toHsl(hex: string): { hue: number; lightness: number } {
  const value = hex.replace('#', '')
  const r = parseInt(value.slice(0, 2), 16) / 255
  const g = parseInt(value.slice(2, 4), 16) / 255
  const b = parseInt(value.slice(4, 6), 16) / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const delta = max - min
  let hue = 0
  if (delta !== 0) {
    if (max === r) hue = 60 * (((g - b) / delta) % 6)
    else if (max === g) hue = 60 * ((b - r) / delta + 2)
    else hue = 60 * ((r - g) / delta + 4)
  }
  if (hue < 0) hue += 360
  return { hue, lightness: (max + min) / 2 }
}

/** Stable, non-cryptographic hash used to give mock data believable, repeatable values. */
export function hashString(value: string): number {
  let hash = 0
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0
  }
  return hash
}

export function stockStatusFor(inStock: boolean, seed: string): { status: StockStatus; onHand?: number } {
  if (!inStock) return { status: 'out_of_stock' }
  const hash = hashString(seed)
  if (hash % 5 === 0) return { status: 'low_stock', onHand: 2 + (hash % 3) }
  return { status: 'in_stock', onHand: 12 + (hash % 30) }
}

export function popularityFor(seed: string, bestseller: boolean, trending: boolean): number {
  const base = hashString(seed) % 40
  return base + (bestseller ? 60 : 0) + (trending ? 30 : 0)
}

/** Compare-at price for roughly a third of products, so discounts appear in the catalogue. */
export function compareAtPriceFor(priceMinor: number, seed: string): number | undefined {
  const hash = hashString(seed)
  const percent = hash % 3 === 0 ? 10 : hash % 7 === 0 ? 15 : 0
  if (percent === 0) return undefined
  return Math.round(priceMinor / (1 - percent / 100) / 100) * 100
}
