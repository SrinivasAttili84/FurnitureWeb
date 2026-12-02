import { SCHEMA_VERSION, type Product } from '../types.ts'
import { SAMPLE_DATES, imageSet, option, reviewSummary, stock, variantsFor } from './helpers.ts'

const dims = (lengthMm: number, widthMm: number, heightMm: number) => ({ lengthMm, widthMm, heightMm })

/* ---------- Beds ---------- */

const riftSlug = 'rift-upholstered-bed'
const riftColour = [
  option(riftSlug, 'colour', 'sand', 'Sand', { swatchHex: '#E9E0D2' }),
  option(riftSlug, 'colour', 'moss', 'Moss', { swatchHex: '#5F6F52' }),
  option(riftSlug, 'colour', 'slate', 'Slate', { swatchHex: '#5B6168' }),
]
const riftSize = [
  option(riftSlug, 'size', 'queen', 'Queen', { priceDeltaMinor: 0 }),
  option(riftSlug, 'size', 'king', 'King', { priceDeltaMinor: 520_000 }),
]

export const riftBed: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-rift-upholstered-bed',
  slug: riftSlug,
  sku: 'TT-BED-2050',
  name: 'Rift Upholstered Bed',
  summary: 'A padded headboard and a sturdy slatted base, in three colourways.',
  description:
    'Rift has a tall padded headboard and a slatted base that supports a firm or soft mattress without a box spring. The fabric is removable from the headboard for cleaning. The frame is assembled with dowels and bolts for stability.',
  brandId: 'brand-terra',
  categoryId: 'cat-bedroom',
  subcategoryId: 'sub-beds',
  tags: ['bed', 'upholstered', 'slatted-base'],
  status: 'active',
  pricing: { listPriceMinor: 3_590_000, discount: { type: 'percent', value: 12, endsAt: '2026-12-31' } },
  media: imageSet(riftSlug, [
    { role: 'hero', alt: 'Rift upholstered bed in sand fabric, queen size' },
    { role: 'lifestyle', alt: 'Rift bed styled with linen bedding and bedside lamps' },
    { role: 'detail', alt: 'Padded headboard stitching detail' },
    { role: 'dimensions', alt: 'Rift bed dimension drawing' },
  ]),
  attributes: {
    materials: [
      { kind: 'solid_wood', description: 'Solid pine and birch-ply slatted base' },
      { kind: 'fabric', description: 'Linen-blend fabric over padded headboard' },
    ],
    woodType: 'Pine and birch plywood',
    dimensions: dims(2090, 1650, 1250),
    packedDimensions: [dims(1700, 300, 300), dims(2100, 600, 200)],
    weightGrams: 58_000,
    finish: { colourName: 'Sand', swatchHex: '#E9E0D2', finish: 'Fabric' },
    upholstery: {
      fabric: 'Linen blend',
      fabricCode: 'TT-LB-03',
      cleaningCode: 'W',
      abrasionRubs: 40_000,
      fillMaterial: 'Polyester wadding',
    },
    roomSuitability: ['bedroom'],
    assembly: { required: true, estimatedMinutes: 90, toolsIncluded: true },
    careInstructions: [
      'Remove the headboard cover and wash at 30°C on a gentle cycle.',
      'Vacuum the base slats monthly.',
      'Tighten bolts every six months.',
    ],
    specs: {
      bedSize: 'queen',
      mattressSizeMm: '1520 × 2000',
      storage: false,
      headboardHeightMm: 1250,
      maxMattressThicknessMm: 300,
    },
  },
  variantOptions: [...riftColour, ...riftSize],
  variants: variantsFor(
    'TT-BED-2050',
    [
      { axis: 'colour', options: riftColour },
      { axis: 'size', options: riftSize },
    ],
    (ids) => stock(ids.includes(riftColour[1].id) ? 0 : 6, { reorderPoint: 2, restockDate: '2026-12-20' }),
    {
      [riftSize[0].id]: dims(2090, 1650, 1250),
      [riftSize[1].id]: dims(2090, 1880, 1250),
    },
  ),
  reviews: reviewSummary([2, 4, 15, 48, 92]),
  flags: { featured: true, bestseller: true },
  warranty: {
    type: 'manufacturer',
    months: 36,
    covers: ['Frame and slats', 'Headboard structure'],
    excludes: ['Fabric wear and staining', 'Damage from moving the bed without disassembly'],
  },
  delivery: {
    leadTimeDaysMin: 6,
    leadTimeDaysMax: 10,
    includesAssembly: true,
    requiresTwoPeople: true,
    oversize: true,
    notes: ['Delivered in flat packs. Assembly is done in the bedroom.'],
  },
  launchedAt: SAMPLE_DATES.launchedAt,
  createdAt: SAMPLE_DATES.createdAt,
  updatedAt: SAMPLE_DATES.updatedAt,
  version: 6,
}

const rookSlug = 'rook-solid-oak-bed'
const rookFinish = [
  option(rookSlug, 'finish', 'natural-oil', 'Natural oil'),
  option(rookSlug, 'finish', 'smoked-oil', 'Smoked oil'),
]
const rookSize = [
  option(rookSlug, 'size', 'double', 'Double', { priceDeltaMinor: -200_000 }),
  option(rookSlug, 'size', 'queen', 'Queen'),
]

export const rookBed: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-rook-solid-oak-bed',
  slug: rookSlug,
  sku: 'OF-BED-1500',
  name: 'Rook Solid Oak Bed',
  summary: 'A solid oak platform bed with a low, sculpted headboard and no metal fixings showing.',
  description:
    'Rook is a platform bed made entirely from solid oak, joined with mortise and tenon and pegged for strength. The low headboard is shaped by hand, and the platform supports a mattress without a base. Choose natural or smoked oil.',
  brandId: 'brand-oak-form',
  categoryId: 'cat-bedroom',
  subcategoryId: 'sub-beds',
  tags: ['bed', 'solid-oak', 'platform', 'joinery'],
  status: 'active',
  pricing: { listPriceMinor: 4_790_000 },
  media: imageSet(rookSlug, [
    { role: 'hero', alt: 'Rook solid oak platform bed in natural oil' },
    { role: 'detail', alt: 'Mortise and tenon joint on the Rook headboard' },
    { role: 'lifestyle', alt: 'Rook bed in a bedroom with a linen throw' },
  ]),
  attributes: {
    materials: [{ kind: 'solid_wood', description: 'Solid oak, mortise-and-tenon joinery' }],
    woodType: 'Oak',
    dimensions: dims(2050, 1600, 950),
    packedDimensions: [dims(2060, 350, 320), dims(1620, 250, 180)],
    weightGrams: 61_000,
    finish: { colourName: 'Natural oak', swatchHex: '#C9A77C', finish: 'Natural oil' },
    roomSuitability: ['bedroom'],
    assembly: { required: true, estimatedMinutes: 75, toolsIncluded: true },
    careInstructions: ['Dust with a dry cloth.', 'Re-oil the frame once a year.', 'Avoid standing liquids on the wood.'],
    specs: { bedSize: 'queen', storage: true, underbedDrawers: 2, maxLoadKg: 300 },
  },
  variantOptions: [...rookFinish, ...rookSize],
  variants: variantsFor(
    'OF-BED-1500',
    [
      { axis: 'finish', options: rookFinish },
      { axis: 'size', options: rookSize },
    ],
    () => stock(7, { reorderPoint: 2 }),
    {
      [rookSize[0].id]: dims(1900, 1400, 950),
      [rookSize[1].id]: dims(2050, 1600, 950),
    },
  ),
  reviews: reviewSummary([0, 2, 7, 26, 54]),
  flags: { featured: false, bestseller: false },
  warranty: {
    type: 'manufacturer',
    months: 60,
    covers: ['Solid oak frame and joinery'],
    excludes: ['Natural timber variations', 'Finish wear with normal use'],
  },
  delivery: {
    leadTimeDaysMin: 7,
    leadTimeDaysMax: 12,
    includesAssembly: true,
    requiresTwoPeople: true,
    oversize: true,
    notes: ['Timber is naturally variable. Samples are available at our showrooms.'],
  },
  launchedAt: '2026-05-05',
  createdAt: '2026-04-20',
  updatedAt: '2026-10-30',
  version: 3,
}

/* ---------- Wardrobes ---------- */

const asterSlug = 'aster-3-door-wardrobe'
const asterColour = [
  option(asterSlug, 'colour', 'oak', 'Natural oak', { swatchHex: '#C9A77C' }),
  option(asterSlug, 'colour', 'white', 'Matte white', { swatchHex: '#F2EEE6' }),
]

export const asterWardrobe: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-aster-3-door-wardrobe',
  slug: asterSlug,
  sku: 'NS-WRD-3300',
  name: 'Aster 3-Door Wardrobe',
  summary: 'Sliding doors and a mirrored centre panel, with hanging space and shelving.',
  description:
    'Aster is a 3-door sliding wardrobe with one mirrored door. The interior has hanging rails, shelves and a drawer unit, and the doors run on soft-close tracks that need no clearance to open.',
  brandId: 'brand-nordhaus',
  categoryId: 'cat-bedroom',
  subcategoryId: 'sub-wardrobes',
  tags: ['wardrobe', 'sliding-doors', 'mirror'],
  status: 'active',
  pricing: { listPriceMinor: 3_990_000 },
  media: imageSet(asterSlug, [
    { role: 'hero', alt: 'Aster 3-door wardrobe in natural oak with a mirrored door' },
    { role: 'detail', alt: 'Sliding door track and soft-close detail' },
    { role: 'dimensions', alt: 'Aster wardrobe dimension drawing' },
  ]),
  attributes: {
    materials: [
      { kind: 'engineered_wood', description: 'Melamine-faced particleboard carcass' },
      { kind: 'glass', description: 'Mirror panel with safety backing' },
    ],
    woodType: 'Engineered (particleboard)',
    dimensions: dims(2250, 600, 2200),
    packedDimensions: [dims(2260, 620, 250), dims(2260, 620, 250), dims(2000, 300, 120)],
    weightGrams: 88_000,
    finish: { colourName: 'Natural oak', swatchHex: '#C9A77C', finish: 'Melamine' },
    roomSuitability: ['bedroom', 'storage'],
    assembly: { required: true, estimatedMinutes: 180, toolsIncluded: false },
    careInstructions: ['Wipe with a dry or lightly damp cloth.', 'Clean the mirror with glass cleaner.', 'Keep doors closed in high humidity.'],
    specs: { doors: 3, slidingDoors: true, mirroredDoor: true, drawers: 3, hangingRailMm: 1100 },
  },
  variantOptions: asterColour,
  variants: variantsFor(
    'NS-WRD-3300',
    [{ axis: 'colour', options: asterColour }],
    () => stock(4, { reorderPoint: 2 }),
  ),
  reviews: reviewSummary([1, 3, 10, 35, 52]),
  flags: { featured: false, bestseller: false },
  warranty: {
    type: 'store',
    months: 12,
    covers: ['Doors, tracks and runners'],
    excludes: ['Damage from wall fixing', 'Mirror breakage after delivery'],
  },
  delivery: {
    leadTimeDaysMin: 8,
    leadTimeDaysMax: 14,
    includesAssembly: false,
    requiresTwoPeople: true,
    oversize: true,
    notes: ['Assembly is booked separately. Wall fixing is recommended for stability.'],
  },
  launchedAt: '2026-03-12',
  createdAt: '2026-02-20',
  updatedAt: '2026-09-28',
  version: 2,
}

const plinthSlug = 'plinth-2-door-wardrobe'
const plinthFinish = [
  option(plinthSlug, 'finish', 'walnut', 'Walnut veneer'),
  option(plinthSlug, 'finish', 'ash', 'Limed ash'),
]

export const plinthWardrobe: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-plinth-2-door-wardrobe',
  slug: plinthSlug,
  sku: 'TT-WRD-1200',
  name: 'Plinth 2-Door Wardrobe',
  summary: 'A solid-framed hinged wardrobe with a raised plinth and dovetailed drawers.',
  description:
    'Plinth is a hinged two-door wardrobe built on a solid timber frame. The raised plinth keeps the base off the floor, and the drawers are dovetailed. Choose walnut veneer or limed ash.',
  brandId: 'brand-terra',
  categoryId: 'cat-bedroom',
  subcategoryId: 'sub-wardrobes',
  tags: ['wardrobe', 'hinged-doors', 'solid-frame'],
  status: 'active',
  pricing: { listPriceMinor: 2_990_000 },
  media: imageSet(plinthSlug, [
    { role: 'hero', alt: 'Plinth 2-door wardrobe in walnut veneer' },
    { role: 'detail', alt: 'Dovetail joint on the Plinth drawer' },
  ]),
  attributes: {
    materials: [
      { kind: 'solid_wood', description: 'Solid timber frame with veneered door panels' },
      { kind: 'engineered_wood', description: 'Birch plywood interior' },
    ],
    woodType: 'Walnut veneer over birch ply',
    dimensions: dims(1200, 580, 2000),
    packedDimensions: [dims(1220, 600, 300), dims(1900, 350, 150)],
    weightGrams: 74_000,
    finish: { colourName: 'Walnut', swatchHex: '#8B5E3C', finish: 'Oil and wax' },
    roomSuitability: ['bedroom'],
    assembly: { required: true, estimatedMinutes: 120, toolsIncluded: true },
    careInstructions: ['Dust with a dry cloth.', 'Re-wax the surface twice a year.'],
    specs: { doors: 2, drawers: 2, hangingRailMm: 1000, plinthHeightMm: 80 },
  },
  variantOptions: plinthFinish,
  variants: variantsFor(
    'TT-WRD-1200',
    [{ axis: 'finish', options: plinthFinish }],
    () => stock(5, { reorderPoint: 2 }),
  ),
  reviews: reviewSummary([0, 1, 5, 19, 40]),
  flags: { featured: true, bestseller: false },
  warranty: {
    type: 'manufacturer',
    months: 36,
    covers: ['Frame, hinges and drawer runners'],
    excludes: ['Finish wear', 'Damage from unsupported shelves'],
  },
  delivery: {
    leadTimeDaysMin: 7,
    leadTimeDaysMax: 12,
    includesAssembly: false,
    requiresTwoPeople: true,
    oversize: true,
    notes: ['Assembly takes two people and about two hours.'],
  },
  launchedAt: '2026-06-20',
  createdAt: '2026-05-30',
  updatedAt: '2026-11-01',
  version: 2,
}

export const BEDROOM_SAMPLES: Product[] = [riftBed, rookBed, asterWardrobe, plinthWardrobe]
