import {
  COLOUR_FAMILIES,
  MATERIAL_FAMILIES,
  ROOM_CATEGORIES,
  SORT_OPTIONS,
  VIEW_MODES,
  type ColourFamily,
  type MaterialFamily,
  type RoomCategory,
  type SortOption,
  type ViewMode,
} from '@/constants/enums'
import { PRICE_RANGES, type PriceRangeId } from '@/constants/catalog'

/**
 * Listing state lives entirely in the URL, so every filtered view can be linked, shared and
 * restored with the back button. Unknown or malformed values are ignored rather than trusted.
 */
export interface ListingState {
  sort: SortOption
  view: ViewMode
  page: number
  inStockOnly: boolean
  priceId: PriceRangeId | undefined
  materials: MaterialFamily[]
  colourFamilies: ColourFamily[]
  room: RoomCategory | undefined
}

const pickOne = <T extends string>(value: string | null, allowed: readonly T[]): T | undefined =>
  value !== null && (allowed as readonly string[]).includes(value) ? (value as T) : undefined

/** Comma-separated multi-value parameter. Duplicates and unknown values are dropped. */
const pickMany = <T extends string>(value: string | null, allowed: readonly T[]): T[] => {
  const picked = new Set<T>()
  for (const part of (value ?? '').split(',')) {
    if ((allowed as readonly string[]).includes(part)) picked.add(part as T)
  }
  return [...picked]
}

export function parseListingState(params: URLSearchParams): ListingState {
  const pageNumber = Number(params.get('page') ?? 1)
  return {
    sort: pickOne(params.get('sort'), SORT_OPTIONS) ?? 'featured',
    view: pickOne(params.get('view'), VIEW_MODES) ?? 'grid',
    page: Number.isInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1,
    inStockOnly: params.get('stock') === '1',
    priceId: pickOne(
      params.get('price'),
      PRICE_RANGES.map((range) => range.id),
    ),
    materials: pickMany(params.get('material'), MATERIAL_FAMILIES),
    colourFamilies: pickMany(params.get('colour'), COLOUR_FAMILIES),
    room: pickOne(params.get('room'), ROOM_CATEGORIES),
  }
}

/** Number of narrowing filters that are active. Sorting and view are not filters. */
export function countActiveFilters(state: ListingState): number {
  return (
    (state.priceId ? 1 : 0) +
    (state.inStockOnly ? 1 : 0) +
    state.materials.length +
    state.colourFamilies.length +
    (state.room ? 1 : 0)
  )
}

export function toggleValue<T>(values: readonly T[], value: T): T[] {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value]
}
