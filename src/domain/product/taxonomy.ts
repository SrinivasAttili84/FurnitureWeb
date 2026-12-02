import type { Brand, Category } from './types.ts'

/**
 * Reference data. In production this comes from the backend. Kept here so the sample
 * catalogue and the validator share one source of truth.
 */

export const BRANDS: Brand[] = [
  { id: 'brand-oak-form', name: 'OAK & FORM', slug: 'oak-and-form', origin: 'in_house' },
  { id: 'brand-terra', name: 'Terra & Timber', slug: 'terra-and-timber', origin: 'partner' },
  { id: 'brand-nordhaus', name: 'Nordhaus Studio', slug: 'nordhaus-studio', origin: 'partner' },
]

export const CATEGORIES: Category[] = [
  { id: 'cat-living', slug: 'living', name: 'Living room', parentId: null, roomTypes: ['living'] },
  { id: 'cat-bedroom', slug: 'bedroom', name: 'Bedroom', parentId: null, roomTypes: ['bedroom'] },
  { id: 'cat-dining', slug: 'dining', name: 'Dining room', parentId: null, roomTypes: ['dining'] },
  { id: 'cat-office', slug: 'office', name: 'Office', parentId: null, roomTypes: ['office'] },
  { id: 'cat-storage', slug: 'storage', name: 'Storage', parentId: null, roomTypes: ['storage'] },

  { id: 'sub-sofas', slug: 'sofas', name: 'Sofas', parentId: 'cat-living', roomTypes: ['living'] },
  { id: 'sub-coffee-tables', slug: 'coffee-tables', name: 'Coffee tables', parentId: 'cat-living', roomTypes: ['living'] },
  { id: 'sub-tv-units', slug: 'tv-units', name: 'TV units', parentId: 'cat-living', roomTypes: ['living'] },
  { id: 'sub-beds', slug: 'beds', name: 'Beds', parentId: 'cat-bedroom', roomTypes: ['bedroom'] },
  { id: 'sub-wardrobes', slug: 'wardrobes', name: 'Wardrobes', parentId: 'cat-bedroom', roomTypes: ['bedroom'] },
  { id: 'sub-dining-tables', slug: 'dining-tables', name: 'Dining tables', parentId: 'cat-dining', roomTypes: ['dining'] },
  { id: 'sub-chairs', slug: 'chairs', name: 'Chairs', parentId: 'cat-dining', roomTypes: ['dining', 'living', 'office'] },
  { id: 'sub-office-desks', slug: 'office-desks', name: 'Office desks', parentId: 'cat-office', roomTypes: ['office'] },
  { id: 'sub-bookshelves', slug: 'bookshelves', name: 'Bookshelves', parentId: 'cat-storage', roomTypes: ['storage', 'office', 'living'] },
]
