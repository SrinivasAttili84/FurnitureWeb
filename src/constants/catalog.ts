import type { ProductFeed } from '@/types/domain'
import type { ProductType } from './navigation'

/** Curated collections. A collection is a set of product types shown on one page. */
export const COLLECTIONS = {
  sofas: {
    title: 'Sofas',
    description: 'Sofas and sectionals built for long evenings, with frames that keep their shape.',
    types: ['sofa'],
  },
  beds: {
    title: 'Beds',
    description: 'Bed frames in solid oak and upholstered finishes, with headboards designed to last.',
    types: ['bed'],
  },
  'dining-tables': {
    title: 'Dining tables',
    description: 'Tables for everyday meals and long dinners, in solid timber and considered proportions.',
    types: ['dining-table'],
  },
  chairs: {
    title: 'Chairs',
    description: 'Dining, lounge and office chairs, selected for comfort across long hours of sitting.',
    types: ['dining-chair', 'armchair', 'office-chair'],
  },
  wardrobes: {
    title: 'Wardrobes',
    description: 'Wardrobes with soft-close doors and interiors that adapt to how you store.',
    types: ['wardrobe'],
  },
  'storage-cabinets': {
    title: 'Storage and cabinets',
    description: 'Sideboards and bookshelves that organise a room without crowding it.',
    types: ['sideboard', 'bookshelf'],
  },
} as const satisfies Record<string, { title: string; description: string; types: readonly ProductType[] }>

export type CollectionSlug = keyof typeof COLLECTIONS

export const FEEDS: Record<ProductFeed, { title: string; description: string }> = {
  'best-sellers': { title: 'Best sellers', description: 'The pieces our customers return to most.' },
  'new-arrivals': { title: 'New arrivals', description: 'Recently added to the collection.' },
  trending: { title: 'Trending now', description: 'Rising quickly across all rooms this season.' },
}

export const PRICE_RANGES = [
  { id: 'under-10k', label: 'Under ₹10,000', minMinor: 0, maxMinor: 1_000_000 },
  { id: '10k-25k', label: '₹10,000 to ₹25,000', minMinor: 1_000_000, maxMinor: 2_500_000 },
  { id: '25k-50k', label: '₹25,000 to ₹50,000', minMinor: 2_500_000, maxMinor: 5_000_000 },
  { id: 'over-50k', label: 'Above ₹50,000', minMinor: 5_000_000, maxMinor: undefined },
] as const

export type PriceRangeId = (typeof PRICE_RANGES)[number]['id']
