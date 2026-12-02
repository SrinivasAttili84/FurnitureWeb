import { assetUrl } from '@/lib/assetUrl'
import { ROOM_CATEGORIES, type RoomCategory } from './enums'

/** Product types used for mega-menu links and listing filters. Slugs match `Product.productType`. */
export const PRODUCT_TYPE_LABELS = {
  sofa: 'Sofas',
  armchair: 'Armchairs',
  'coffee-table': 'Coffee tables',
  'side-table': 'Side tables',
  bed: 'Beds',
  'bedside-table': 'Bedside tables',
  wardrobe: 'Wardrobes',
  'dining-table': 'Dining tables',
  'dining-chair': 'Dining chairs',
  desk: 'Desks',
  'office-chair': 'Office chairs',
  bookshelf: 'Bookshelves',
  sideboard: 'Sideboards',
} as const

export type ProductType = keyof typeof PRODUCT_TYPE_LABELS

export interface NavGroup {
  title: string
  types: ProductType[]
}

export interface NavCategory {
  /** Short label for navigation bars. */
  label: string
  /** Full page title, such as "Living room". */
  title: string
  groups: NavGroup[]
  featureImage: string
  /** Photo shown in the mega menu. Falls back to featureImage when absent. */
  menuImage?: string
}

/** Mega-menu structure per room. Adding a room means adding one entry here. */
export const NAVIGATION: Record<RoomCategory, NavCategory> = {
  living: {
    label: 'Living',
    title: 'Living room',
    featureImage: assetUrl('images/rooms/living.svg'),
    menuImage: assetUrl('assets/products/orla-sectional-sofa.webp'),
    groups: [
      { title: 'Seating', types: ['sofa', 'armchair'] },
      { title: 'Tables', types: ['coffee-table', 'side-table'] },
    ],
  },
  bedroom: {
    label: 'Bedroom',
    title: 'Bedroom',
    featureImage: assetUrl('images/rooms/bedroom.svg'),
    menuImage: assetUrl('assets/products/drift-bed-frame.webp'),
    groups: [
      { title: 'Sleep', types: ['bed', 'bedside-table'] },
      { title: 'Storage', types: ['wardrobe'] },
    ],
  },
  dining: {
    label: 'Dining',
    title: 'Dining room',
    featureImage: assetUrl('images/rooms/dining.svg'),
    menuImage: assetUrl('assets/products/linden-dining-table.webp'),
    groups: [
      { title: 'Tables', types: ['dining-table'] },
      { title: 'Seating', types: ['dining-chair'] },
    ],
  },
  workspace: {
    label: 'Workspace',
    title: 'Office furniture',
    featureImage: assetUrl('images/rooms/workspace.svg'),
    menuImage: assetUrl('assets/categories/workspace.webp'),
    groups: [
      { title: 'Desks', types: ['desk'] },
      { title: 'Seating', types: ['office-chair'] },
    ],
  },
  storage: {
    label: 'Storage',
    title: 'Storage and cabinets',
    featureImage: assetUrl('images/rooms/storage.svg'),
    groups: [
      { title: 'Shelving', types: ['bookshelf'] },
      { title: 'Cabinets', types: ['sideboard'] },
    ],
  },
}

export const NAV_CATEGORIES = ROOM_CATEGORIES
