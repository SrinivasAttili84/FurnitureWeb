/**
 * Canonical product model for the furniture catalogue.
 *
 * Design rules:
 * - This module is pure data types and has no React, routing or copy. UI code reads it
 *   through projection functions (pricing.ts, availability.ts), never by shaping it ad hoc.
 * - Money is integer paise (INR minor units). Dimensions are integer millimetres and
 *   weights integer grams, so no floating-point rounding is stored.
 * - A Product is one style. Variants are its sellable SKUs (a size, colour, material or
 *   finish combination). Stock, price deltas and dimension overrides live on variants.
 * - Category-specific details that do not apply to every product go in `attributes.specs`
 *   as typed key/value pairs, so new subcategories do not need schema changes.
 * - Reviews are a separate collection. The product carries a denormalised summary for listings.
 * - `schemaVersion` and `version` allow safe migration and optimistic concurrency when a
 *   backend is introduced.
 */

export const SCHEMA_VERSION = 1 as const

export const ROOM_TYPES = ['living', 'bedroom', 'dining', 'office', 'storage'] as const
export type RoomType = (typeof ROOM_TYPES)[number]

export const VARIANT_AXES = ['colour', 'size', 'material', 'finish'] as const
export type VariantAxis = (typeof VARIANT_AXES)[number]

export type ProductStatus = 'draft' | 'active' | 'archived'
export type VariantStatus = 'active' | 'discontinued'
export type Availability = 'in_stock' | 'low_stock' | 'preorder' | 'out_of_stock'
export type ReviewStatus = 'published' | 'pending' | 'rejected'
export type MaterialKind =
  | 'solid_wood'
  | 'engineered_wood'
  | 'metal'
  | 'glass'
  | 'stone'
  | 'rattan'
  | 'fabric'
  | 'leather'
  | 'plastic'
  | 'composite'
export type ImageRole = 'hero' | 'gallery' | 'detail' | 'lifestyle' | 'dimensions'
export type DiscountType = 'percent' | 'fixed'
export type WarrantyType = 'manufacturer' | 'store'
/** Upholstery cleaning codes printed on fabric labels: W water-based, S solvent, WS either, X vacuum only. */
export type CleaningCode = 'W' | 'S' | 'WS' | 'X'

/** Taxonomy */

export interface Brand {
  id: string
  name: string
  slug: string
  origin: 'in_house' | 'partner'
}

/** A taxonomy node. Top level nodes have parentId null; subcategories point at their parent. */
export interface Category {
  id: string
  slug: string
  name: string
  parentId: string | null
  roomTypes: RoomType[]
}

/** Physical measures */

export interface Dimensions {
  lengthMm: number
  widthMm: number
  heightMm: number
}

/** Pricing */

export interface PriceDiscount {
  type: DiscountType
  /** Percent (1 to 90) for `percent`, paise off for `fixed`. */
  value: number
  startsAt?: string
  endsAt?: string
}

export interface Pricing {
  /** Listed (MRP) price in paise, before discount and variant deltas. */
  listPriceMinor: number
  discount?: PriceDiscount
}

/** Media */

export interface ProductImage {
  id: string
  url: string
  alt: string
  role: ImageRole
  sortOrder: number
  /** Optional link to variant options, for example the images that show a particular colour. */
  variantOptionIds?: string[]
}

/** Variants */

export interface VariantOption {
  id: string
  axis: VariantAxis
  label: string
  /** Hex colour for swatches. Only meaningful on the colour axis. */
  swatchHex?: string
  /** Added to the list price, in paise, when this option is selected. */
  priceDeltaMinor: number
}

export interface StockLevel {
  onHand: number
  reserved: number
  /** When available units fall to this number or below, availability reads `low_stock`. */
  reorderPoint: number
  allowBackorder: boolean
  restockDate?: string
}

export interface Variant {
  id: string
  /** Sellable SKU. Unique across the whole catalogue. */
  sku: string
  /** Exactly one option per axis that the product offers. */
  optionIds: string[]
  /** Replaces the list price when set. Otherwise list price plus option deltas. */
  priceOverrideMinor?: number
  /** Set for size variants whose dimensions differ from the product's base dimensions. */
  dimensionsOverride?: Dimensions
  weightOverrideGrams?: number
  barcode?: string
  stock: StockLevel
  status: VariantStatus
}

/** Furniture attributes */

export interface MaterialSpec {
  kind: MaterialKind
  /** Free text for display, for example "Solid oak frame with engineered core". */
  description: string
}

export interface FinishSpec {
  colourName: string
  swatchHex: string
  /** For example matte, satin, natural oil, lacquer, veneer. */
  finish: string
}

export interface UpholsterySpec {
  fabric: string
  fabricCode?: string
  cleaningCode: CleaningCode
  /** Martindale abrasion rubs, a durability measure on fabric labels. */
  abrasionRubs?: number
  fillMaterial?: string
}

export interface AssemblySpec {
  required: boolean
  estimatedMinutes?: number
  toolsIncluded: boolean
  instructionsUrl?: string
}

export interface FurnitureAttributes {
  materials: MaterialSpec[]
  /** Timber species where relevant, for example Oak, Walnut, Teak, Ash, or "Engineered (plywood)". */
  woodType?: string
  dimensions: Dimensions
  /** One entry per carton, so delivery can plan for oversize boxes. */
  packedDimensions: Dimensions[]
  weightGrams: number
  finish: FinishSpec
  upholstery?: UpholsterySpec
  roomSuitability: RoomType[]
  assembly: AssemblySpec
  careInstructions: string[]
  /**
   * Subcategory-specific facts. Typed to keep UI rendering safe, for example
   * { drawers: 2, seatingCapacity: 3, bedSize: 'queen' }.
   */
  specs: Record<string, string | number | boolean>
}

/** Commercial terms */

export interface Warranty {
  type: WarrantyType
  months: number
  covers: string[]
  excludes: string[]
}

export interface DeliveryInfo {
  leadTimeDaysMin: number
  leadTimeDaysMax: number
  includesAssembly: boolean
  /** Two-person or white-glove service. */
  requiresTwoPeople: boolean
  oversize: boolean
  notes: string[]
}

/** Reviews */

export interface ReviewSummary {
  count: number
  /** Mean rating from 0 to 5, one decimal place. */
  average: number
  /** Counts for 1, 2, 3, 4 and 5 stars, in that order. Must sum to `count`. */
  histogram: [number, number, number, number, number]
}

export interface Review {
  id: string
  productId: string
  variantId?: string
  rating: 1 | 2 | 3 | 4 | 5
  title: string
  body: string
  authorName: string
  verifiedPurchase: boolean
  status: ReviewStatus
  createdAt: string
}

/** Aggregate root */

export interface Product {
  schemaVersion: typeof SCHEMA_VERSION
  id: string
  /** URL key. Unique and stable once published. */
  slug: string
  /** Style SKU shared by all variants. */
  sku: string
  name: string
  summary: string
  description: string
  brandId: string
  categoryId: string
  subcategoryId: string
  tags: string[]
  status: ProductStatus
  pricing: Pricing
  media: ProductImage[]
  attributes: FurnitureAttributes
  variantOptions: VariantOption[]
  variants: Variant[]
  reviews: ReviewSummary
  flags: {
    featured: boolean
    bestseller: boolean
  }
  warranty: Warranty
  delivery: DeliveryInfo
  /** Used for "new arrivals" and sorting. */
  launchedAt: string
  createdAt: string
  updatedAt: string
  /** Incremented on each write. Send it back to detect concurrent edits. */
  version: number
  /** Present when the record is imported from another system. */
  external?: { source: string; externalId: string }
}
