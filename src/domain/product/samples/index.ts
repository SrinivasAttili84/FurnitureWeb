import type { Product } from '../types.ts'
import { LIVING_SAMPLES } from './living.ts'
import { MEDIA_UNIT_SAMPLES } from './media-units.ts'
import { BEDROOM_SAMPLES } from './bedroom.ts'
import { DINING_OFFICE_STORAGE_SAMPLES } from './dining-office-storage.ts'

/** All sample products across the nine required furniture types. */
export const SAMPLE_PRODUCTS: Product[] = [
  ...LIVING_SAMPLES,
  ...MEDIA_UNIT_SAMPLES,
  ...BEDROOM_SAMPLES,
  ...DINING_OFFICE_STORAGE_SAMPLES,
]
