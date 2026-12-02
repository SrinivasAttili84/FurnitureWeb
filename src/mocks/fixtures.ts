import { assetUrl } from '@/lib/assetUrl'
import type { Order, Product, User } from '@/types/domain'
import type { ColourFamily } from '@/constants/enums'
import { colourFamilyFor, compareAtPriceFor, materialFamiliesFor, popularityFor, stockStatusFor } from '@/lib/catalogFacets'
import type { ProductType } from '@/constants/navigation'
import type { RoomCategory } from '@/constants/enums'
import { PRODUCT_IMAGES } from '@/constants/productImages'

/** Illustration set per product (front, side, detail) in public/images/products. Swap for photography when available. */
const art = (name: string, view: 'front' | 'side' | 'detail' = 'front') => assetUrl(`images/products/${name}-${view}.svg`)

interface ProductInput {
  id: string
  slug: string
  /** Key of the illustration set in public/images/products. */
  art: string
  name: string
  category: RoomCategory
  productType: ProductType
  priceMinor: number
  colours: Product['colours']
  sizes: Product['sizes']
  inStock: boolean
  assemblyRequired: boolean
  createdAt: string
  bestseller?: boolean
  trending?: boolean
  specs?: Record<string, string>
}

const DEFAULT_SPECS = {
  Material: 'Solid wood frame',
  Upholstery: 'Woven fabric',
  Dimensions: '210 × 88 × 82 cm',
}

type FacetKeys = 'materials' | 'colourFamilies' | 'stockStatus' | 'stockOnHand' | 'compareAtPriceMinor' | 'popularity'

/** Adds facets derived from product text, stock and colour so the API can filter and sort on them. */
const withFacets = (base: Omit<Product, FacetKeys>): Product => {
  const seed = base.id
  const stock = stockStatusFor(base.inStock, seed)
  const compareAt = compareAtPriceFor(base.priceMinor, seed)
  const families = base.colours
    .map((colour) => (colour.swatch ? colourFamilyFor(colour.swatch) : undefined))
    .filter((family): family is ColourFamily => family !== undefined)
  return {
    ...base,
    materials: materialFamiliesFor([base.specs.Material, base.specs.Upholstery, base.specs.Seat, base.specs.Headboard]),
    colourFamilies: [...new Set(families)],
    stockStatus: stock.status,
    ...(stock.onHand !== undefined ? { stockOnHand: stock.onHand } : {}),
    ...(compareAt !== undefined ? { compareAtPriceMinor: compareAt } : {}),
    popularity: popularityFor(seed, Boolean(base.bestseller), Boolean(base.trending)),
  }
}

/** Extracted photo for a product when one is mapped; otherwise undefined and the SVG set is used. */
const mappedPhoto = (id: string): string | undefined => PRODUCT_IMAGES[id]

const toProduct = (input: ProductInput): Product => withFacets({
  id: input.id,
  slug: input.slug,
  name: input.name,
  category: input.category,
  productType: input.productType,
  priceMinor: input.priceMinor,
  image: mappedPhoto(input.id) ?? art(input.art),
  images: mappedPhoto(input.id)
    ? [mappedPhoto(input.id) as string]
    : [art(input.art, 'front'), art(input.art, 'side'), art(input.art, 'detail')],
  description: 'Crafted for everyday comfort, with a durable frame and a finish that suits any room.',
  specs: input.specs ?? DEFAULT_SPECS,
  colours: input.colours,
  sizes: input.sizes,
  inStock: input.inStock,
  assemblyRequired: input.assemblyRequired,
  createdAt: input.createdAt,
  bestseller: Boolean(input.bestseller),
  trending: Boolean(input.trending),
})

const OATMEAL = { id: 'oatmeal', label: 'Oatmeal', swatch: '#d8c7ae' }
const CARAMEL = { id: 'caramel', label: 'Caramel', swatch: '#b0703a' }
const OLIVE = { id: 'olive', label: 'Olive', swatch: '#6b6b3a' }
const ESPRESSO = { id: 'espresso', label: 'Espresso', swatch: '#4a2c22' }
const SAGE = { id: 'sage', label: 'Sage', swatch: '#9aa58a' }

const SOFA_SIZES = [
  { id: '3-seater', label: '3-seater', priceDeltaMinor: 0 },
  { id: '2-seater', label: '2-seater', priceDeltaMinor: -500_000 },
]
const BED_SIZES = [
  { id: 'queen', label: 'Queen', priceDeltaMinor: 0 },
  { id: 'king', label: 'King', priceDeltaMinor: 500_000 },
]
const OAK = { Material: 'Solid oak', Finish: 'Natural' }

export const PRODUCTS: Product[] = [
  // Living
  toProduct({ id: 'p-haven', slug: 'haven-3-seater-sofa', art: 'haven', name: 'Haven 3-Seater Sofa', category: 'living', productType: 'sofa', priceMinor: 3_990_000, colours: [OATMEAL, CARAMEL, OLIVE, ESPRESSO], sizes: SOFA_SIZES, inStock: true, assemblyRequired: true, createdAt: '2026-09-01', bestseller: true }),
  toProduct({ id: 'p-vale', slug: 'vale-sofa', art: 'vale', name: 'Vale Sofa', category: 'living', productType: 'sofa', priceMinor: 3_690_000, colours: [OLIVE, OATMEAL], sizes: SOFA_SIZES, inStock: true, assemblyRequired: true, createdAt: '2026-04-10' }),
  toProduct({ id: 'p-arbor', slug: 'arbor-sofa', art: 'arbor', name: 'Arbor Sofa', category: 'living', productType: 'sofa', priceMinor: 4_190_000, colours: [OATMEAL, CARAMEL], sizes: SOFA_SIZES, inStock: true, assemblyRequired: true, createdAt: '2026-03-05' }),
  toProduct({ id: 'p-noah', slug: 'noah-sofa', art: 'noah', name: 'Noah Sofa', category: 'living', productType: 'sofa', priceMinor: 3_890_000, colours: [ESPRESSO, OLIVE], sizes: SOFA_SIZES, inStock: true, assemblyRequired: true, createdAt: '2026-02-14', trending: true }),
  toProduct({ id: 'p-elara', slug: 'elara-sofa', art: 'elara', name: 'Elara Sofa', category: 'living', productType: 'sofa', priceMinor: 4_690_000, colours: [OATMEAL], sizes: SOFA_SIZES, inStock: true, assemblyRequired: true, createdAt: '2026-01-22' }),
  toProduct({ id: 'p-orla', slug: 'orla-sectional-sofa', art: 'orla', name: 'Orla Sectional Sofa', category: 'living', productType: 'sofa', priceMinor: 5_490_000, colours: [SAGE, OATMEAL], sizes: SOFA_SIZES, inStock: true, assemblyRequired: true, createdAt: '2026-10-18', trending: true }),
  toProduct({ id: 'p-bayo', slug: 'bayo-sofa-bed', art: 'bayo', name: 'Bayo Sofa Bed', category: 'living', productType: 'sofa', priceMinor: 4_290_000, colours: [OATMEAL, ESPRESSO], sizes: SOFA_SIZES, inStock: true, assemblyRequired: true, createdAt: '2026-06-09' }),
  toProduct({ id: 'p-arc', slug: 'arc-lounge-chair', art: 'arc', name: 'Arc Lounge Chair', category: 'living', productType: 'armchair', priceMinor: 1_290_000, colours: [OATMEAL, SAGE], sizes: [], inStock: true, assemblyRequired: false, createdAt: '2026-07-20', bestseller: true, specs: { Material: 'Solid wood frame', Upholstery: 'Bouclé', Dimensions: '76 × 80 × 84 cm' } }),
  toProduct({ id: 'p-cove', slug: 'cove-armchair', art: 'cove', name: 'Cove Armchair', category: 'living', productType: 'armchair', priceMinor: 1_090_000, colours: [OLIVE, OATMEAL], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-08-03', specs: { Material: 'Beech frame', Upholstery: 'Linen blend', Dimensions: '74 × 78 × 80 cm' } }),
  toProduct({ id: 'p-ridge', slug: 'ridge-armchair', art: 'ridge', name: 'Ridge Armchair', category: 'living', productType: 'armchair', priceMinor: 1_450_000, colours: [CARAMEL, ESPRESSO], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-05-27', specs: { Material: 'Oak frame', Upholstery: 'Top-grain leather', Dimensions: '78 × 84 × 82 cm' } }),
  toProduct({ id: 'p-forma-table', slug: 'forma-coffee-table', art: 'forma-table', name: 'Forma Coffee Table', category: 'living', productType: 'coffee-table', priceMinor: 890_000, colours: [], sizes: [], inStock: true, assemblyRequired: false, createdAt: '2026-06-02', bestseller: true, specs: { Material: 'Solid oak', Finish: 'Oak', Dimensions: 'Ø 90 × 40 cm' } }),
  toProduct({ id: 'p-tarn', slug: 'tarn-coffee-table', art: 'tarn', name: 'Tarn Coffee Table', category: 'living', productType: 'coffee-table', priceMinor: 1_190_000, colours: [], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-10-02', trending: true, specs: { Material: 'Walnut veneer', Finish: 'Oiled', Dimensions: '110 × 60 × 42 cm' } }),
  toProduct({ id: 'p-forma-side', slug: 'forma-side-table', art: 'forma-side', name: 'Forma Side Table', category: 'living', productType: 'side-table', priceMinor: 690_000, colours: [], sizes: [], inStock: true, assemblyRequired: false, createdAt: '2025-12-01', specs: { Material: 'Solid oak', Finish: 'Oak', Dimensions: 'Ø 45 × 52 cm' } }),
  toProduct({ id: 'p-nell', slug: 'nell-side-table', art: 'nell', name: 'Nell Side Table', category: 'living', productType: 'side-table', priceMinor: 540_000, colours: [], sizes: [], inStock: true, assemblyRequired: false, createdAt: '2026-04-28', specs: { Material: 'Walnut veneer', Finish: 'Oiled', Dimensions: 'Ø 40 × 50 cm' } }),

  // Dining
  toProduct({ id: 'p-linden-dining', slug: 'linden-dining-table', art: 'linden-dining', name: 'Linden Dining Table', category: 'dining', productType: 'dining-table', priceMinor: 2_490_000, colours: [], sizes: [], inStock: false, assemblyRequired: true, createdAt: '2026-08-12', specs: { ...OAK, Dimensions: '180 × 90 × 76 cm' } }),
  toProduct({ id: 'p-hearth', slug: 'hearth-dining-table', art: 'hearth', name: 'Hearth Dining Table', category: 'dining', productType: 'dining-table', priceMinor: 2_190_000, colours: [], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-07-05', bestseller: true, specs: { Material: 'Walnut veneer', Finish: 'Oiled', Dimensions: '160 × 90 × 76 cm' } }),
  toProduct({ id: 'p-marrow', slug: 'marrow-dining-table', art: 'marrow', name: 'Marrow Dining Table', category: 'dining', productType: 'dining-table', priceMinor: 3_190_000, colours: [], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-03-21', specs: { ...OAK, Dimensions: '220 × 100 × 76 cm' } }),
  toProduct({ id: 'p-linden-chair', slug: 'linden-dining-chair', art: 'linden-chair', name: 'Linden Dining Chair', category: 'dining', productType: 'dining-chair', priceMinor: 790_000, colours: [], sizes: [], inStock: true, assemblyRequired: false, createdAt: '2025-11-15', specs: { Material: 'Solid oak', Seat: 'Woven cane', Dimensions: '46 × 52 × 80 cm' } }),
  toProduct({ id: 'p-ash', slug: 'ash-dining-chair', art: 'ash', name: 'Ash Dining Chair', category: 'dining', productType: 'dining-chair', priceMinor: 850_000, colours: [], sizes: [], inStock: true, assemblyRequired: false, createdAt: '2026-02-08', bestseller: true, specs: { Material: 'Ash wood', Seat: 'Upholstered, linen', Dimensions: '48 × 55 × 82 cm' } }),
  toProduct({ id: 'p-tulle', slug: 'tulle-dining-chair', art: 'tulle', name: 'Tulle Dining Chair', category: 'dining', productType: 'dining-chair', priceMinor: 690_000, colours: [], sizes: [], inStock: true, assemblyRequired: false, createdAt: '2026-09-27', trending: true, specs: { Material: 'Beech', Seat: 'Bouclé', Dimensions: '47 × 52 × 81 cm' } }),
  toProduct({ id: 'p-quill', slug: 'quill-dining-chair', art: 'quill', name: 'Quill Dining Chair', category: 'dining', productType: 'dining-chair', priceMinor: 720_000, colours: [], sizes: [], inStock: true, assemblyRequired: false, createdAt: '2026-05-14', specs: { Material: 'Walnut', Seat: 'Leather', Dimensions: '46 × 50 × 84 cm' } }),

  // Bedroom
  toProduct({ id: 'p-lune-bed', slug: 'lune-bed-frame', art: 'lune', name: 'Lune Bed Frame', category: 'bedroom', productType: 'bed', priceMinor: 2_990_000, colours: [OATMEAL, ESPRESSO], sizes: BED_SIZES, inStock: true, assemblyRequired: true, createdAt: '2026-10-08', bestseller: true, specs: { Material: 'Solid oak', Finish: 'Natural', Headboard: 'Upholstered, linen' } }),
  toProduct({ id: 'p-calm-bed', slug: 'calm-bed-frame', art: 'calm', name: 'Calm Bed Frame', category: 'bedroom', productType: 'bed', priceMinor: 2_490_000, colours: [SAGE, OATMEAL], sizes: BED_SIZES, inStock: true, assemblyRequired: true, createdAt: '2026-11-20', specs: { Material: 'Ash wood', Headboard: 'Bouclé', Dimensions: '170 × 215 × 110 cm' } }),
  toProduct({ id: 'p-drift-bed', slug: 'drift-bed-frame', art: 'drift', name: 'Drift Bed Frame', category: 'bedroom', productType: 'bed', priceMinor: 3_790_000, colours: [ESPRESSO, OATMEAL], sizes: BED_SIZES, inStock: true, assemblyRequired: true, createdAt: '2026-06-30', trending: true, specs: { Material: 'Walnut', Headboard: 'Leather', Dimensions: '170 × 215 × 115 cm' } }),
  toProduct({ id: 'p-sera-bedside', slug: 'sera-bedside-table', art: 'sera', name: 'Sera Bedside Table', category: 'bedroom', productType: 'bedside-table', priceMinor: 790_000, colours: [], sizes: [], inStock: true, assemblyRequired: false, createdAt: '2026-09-18', specs: { Material: 'Oak veneer', Drawers: 'One soft-close drawer', Dimensions: '45 × 40 × 52 cm' } }),
  toProduct({ id: 'p-mira-bedside', slug: 'mira-bedside-table', art: 'mira', name: 'Mira Bedside Table', category: 'bedroom', productType: 'bedside-table', priceMinor: 690_000, colours: [], sizes: [], inStock: true, assemblyRequired: false, createdAt: '2026-04-02', specs: { Material: 'Lacquered MDF', Drawers: 'Two', Dimensions: '42 × 38 × 50 cm' } }),
  toProduct({ id: 'p-halo-bedside', slug: 'halo-bedside-table', art: 'halo', name: 'Halo Bedside Table', category: 'bedroom', productType: 'bedside-table', priceMinor: 990_000, colours: [], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-01-30', bestseller: true, specs: { Material: 'Walnut veneer', Drawers: 'One, with cable slot', Dimensions: '48 × 42 × 56 cm' } }),
  toProduct({ id: 'p-aster-wardrobe', slug: 'aster-wardrobe', art: 'aster', name: 'Aster Wardrobe', category: 'bedroom', productType: 'wardrobe', priceMinor: 3_490_000, colours: [], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-06-25', specs: { Material: 'Engineered oak', Doors: 'Two sliding', Dimensions: '180 × 58 × 210 cm' } }),
  toProduct({ id: 'p-nord-wardrobe', slug: 'nord-wardrobe', art: 'nord', name: 'Nord Wardrobe', category: 'bedroom', productType: 'wardrobe', priceMinor: 4_290_000, colours: [], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-10-11', bestseller: true, specs: { Material: 'Walnut veneer', Doors: 'Two hinged, soft-close', Dimensions: '160 × 58 × 220 cm' } }),
  toProduct({ id: 'p-clara-wardrobe', slug: 'clara-wardrobe', art: 'clara', name: 'Clara Wardrobe', category: 'bedroom', productType: 'wardrobe', priceMinor: 2_890_000, colours: [], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-08-22', trending: true, specs: { Material: 'Lacquered MDF', Doors: 'Two, with mirror', Dimensions: '140 × 56 × 200 cm' } }),

  // Workspace
  toProduct({ id: 'p-sol-desk', slug: 'sol-writing-desk', art: 'sol', name: 'Sol Writing Desk', category: 'workspace', productType: 'desk', priceMinor: 1_590_000, colours: [], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2025-10-30', specs: { Material: 'Oak veneer', Finish: 'Natural', Dimensions: '120 × 60 × 75 cm' } }),
  toProduct({ id: 'p-ledger-desk', slug: 'ledger-desk', art: 'ledger', name: 'Ledger Desk', category: 'workspace', productType: 'desk', priceMinor: 1_890_000, colours: [], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-09-09', trending: true, specs: { Material: 'Walnut veneer', Drawers: 'Two, with cable tray', Dimensions: '140 × 65 × 76 cm' } }),
  toProduct({ id: 'p-kiri-chair', slug: 'kiri-office-chair', art: 'kiri', name: 'Kiri Office Chair', category: 'workspace', productType: 'office-chair', priceMinor: 1_190_000, colours: [ESPRESSO, SAGE], sizes: [], inStock: false, assemblyRequired: true, createdAt: '2026-10-30', specs: { Material: 'Recycled mesh and steel', Adjustment: 'Lumbar, height, arms' } }),
  toProduct({ id: 'p-steady-chair', slug: 'steady-office-chair', art: 'steady', name: 'Steady Office Chair', category: 'workspace', productType: 'office-chair', priceMinor: 1_390_000, colours: [], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-07-16', bestseller: true, specs: { Material: 'Mesh and aluminium', Adjustment: 'Lumbar, height, 4D arms', Dimensions: '64 × 62 × 110 cm' } }),

  // Storage
  toProduct({ id: 'p-vera-bookshelf', slug: 'vera-bookshelf', art: 'vera', name: 'Vera Bookshelf', category: 'storage', productType: 'bookshelf', priceMinor: 1_890_000, colours: [], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-05-18', specs: { Material: 'Oak veneer', Finish: 'Natural', Dimensions: '120 × 35 × 180 cm' } }),
  toProduct({ id: 'p-lattice-bookshelf', slug: 'lattice-bookshelf', art: 'lattice', name: 'Lattice Bookshelf', category: 'storage', productType: 'bookshelf', priceMinor: 1_290_000, colours: [], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-10-25', trending: true, specs: { Material: 'Lacquered MDF', Finish: 'Sand', Dimensions: '90 × 35 × 180 cm' } }),
  toProduct({ id: 'p-oslo-sideboard', slug: 'oslo-sideboard', art: 'oslo', name: 'Oslo Sideboard', category: 'storage', productType: 'sideboard', priceMinor: 2_590_000, colours: [], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-05-02', bestseller: true, specs: { Material: 'Solid oak', Doors: 'Three, with push latch', Dimensions: '160 × 42 × 78 cm' } }),
  toProduct({ id: 'p-hollow-sideboard', slug: 'hollow-sideboard', art: 'hollow', name: 'Hollow Sideboard', category: 'storage', productType: 'sideboard', priceMinor: 2_190_000, colours: [], sizes: [], inStock: true, assemblyRequired: true, createdAt: '2026-03-14', specs: { Material: 'Walnut veneer', Doors: 'Two, with interior shelf', Dimensions: '140 × 42 × 75 cm' } }),
]

export const MOCK_USER: User = {
  id: 'u-ananya',
  name: 'Ananya Rao',
  email: 'ananya@example.com',
  phone: '9876543210',
}

export const ORDER_SEED: Order[] = [
  {
    id: 'OF-10428',
    placedAt: '2026-11-24T10:15:00+05:30',
    status: 'shipped',
    items: [
      { productId: 'p-haven', name: 'Haven 3-Seater Sofa', image: art('haven'), quantity: 1, unitPriceMinor: 3_990_000 },
      { productId: 'p-forma-table', name: 'Forma Coffee Table', image: art('forma-table'), quantity: 1, unitPriceMinor: 890_000 },
    ],
    totalMinor: 4_880_000,
    paymentMethod: 'upi',
    address: {
      fullName: 'Ananya Rao',
      phone: '9876543210',
      line1: '12 Sample Street',
      city: 'Hyderabad',
      state: 'Telangana',
      pinCode: '500081',
    },
  },
]
