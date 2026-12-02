import { SCHEMA_VERSION, type Product } from '../types.ts'
import { SAMPLE_DATES, imageSet, option, reviewSummary, stock, variantsFor } from './helpers.ts'

const dims = (lengthMm: number, widthMm: number, heightMm: number) => ({ lengthMm, widthMm, heightMm })

/* ---------- Sofas ---------- */

const alderSlug = 'alder-3-seater-sofa'
const alderColour = [
  option(alderSlug, 'colour', 'oatmeal', 'Oatmeal', { swatchHex: '#D8C7AE' }),
  option(alderSlug, 'colour', 'olive', 'Olive', { swatchHex: '#6B6B3A' }),
  option(alderSlug, 'colour', 'espresso', 'Espresso', { swatchHex: '#4A2C22' }),
]
const alderSize3 = option(alderSlug, 'size', '3seat', '3-seater')
const alderSize2 = option(alderSlug, 'size', '2seat', '2-seater', { priceDeltaMinor: -450_000 })

export const alderSofa: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-alder-3-seater-sofa',
  slug: alderSlug,
  sku: 'OF-SOF-1001',
  name: 'Alder 3-Seater Sofa',
  summary: 'Solid oak frame and a deep bouclé seat for everyday comfort.',
  description:
    'The Alder sofa is built on a kiln-dried solid oak frame with sinuous springs and high-resilience foam. The bouclé upholstery is tightly woven for everyday use, and the removable seat cushions can be rotated to share wear evenly.',
  brandId: 'brand-oak-form',
  categoryId: 'cat-living',
  subcategoryId: 'sub-sofas',
  tags: ['sofa', 'oak', 'boucle', 'living-room'],
  status: 'active',
  pricing: {
    listPriceMinor: 4_290_000,
    discount: { type: 'percent', value: 10, startsAt: '2026-11-20', endsAt: '2026-12-31' },
  },
  media: imageSet(alderSlug, [
    { role: 'hero', alt: 'Alder 3-seater sofa in oatmeal bouclé, front view' },
    { role: 'gallery', alt: 'Alder sofa side profile showing the oak frame' },
    { role: 'detail', alt: 'Close-up of the bouclé weave and oak arm detail' },
    { role: 'dimensions', alt: 'Alder sofa dimension drawing' },
  ]),
  attributes: {
    materials: [
      { kind: 'solid_wood', description: 'Solid oak frame, kiln dried' },
      { kind: 'fabric', description: 'Bouclé upholstery over high-resilience foam' },
    ],
    woodType: 'Oak',
    dimensions: dims(2100, 880, 820),
    packedDimensions: [dims(2150, 460, 900), dims(1200, 420, 300)],
    weightGrams: 48_000,
    finish: { colourName: 'Oatmeal', swatchHex: '#D8C7AE', finish: 'Natural oil' },
    upholstery: {
      fabric: 'Bouclé',
      fabricCode: 'OF-BQ-07',
      cleaningCode: 'S',
      abrasionRubs: 60_000,
      fillMaterial: 'High-resilience foam with fibre wrap',
    },
    roomSuitability: ['living'],
    assembly: { required: true, estimatedMinutes: 25, toolsIncluded: true },
    careInstructions: [
      'Vacuum weekly with an upholstery brush.',
      'Spot clean with a solvent-based cleaner only. Test on a hidden area first.',
      'Rotate seat cushions every three months.',
    ],
    specs: { seatingCapacity: 3, seatDepthMm: 560, reclining: false, sofaBed: false },
  },
  variantOptions: [...alderColour, alderSize3, alderSize2],
  variants: variantsFor(
    'OF-SOF-1001',
    [
      { axis: 'colour', options: alderColour },
      { axis: 'size', options: [alderSize3, alderSize2] },
    ],
    (ids) => stock(ids.includes(alderColour[2].id) ? 2 : 8, { reorderPoint: 3 }),
    { [alderSize3.id]: dims(2100, 880, 820), [alderSize2.id]: dims(1600, 880, 820) },
  ),
  reviews: reviewSummary([2, 3, 18, 64, 121]),
  flags: { featured: true, bestseller: true },
  warranty: {
    type: 'manufacturer',
    months: 24,
    covers: ['Frame and springs', 'Stitching and zip'],
    excludes: ['Normal wear on upholstery', 'Stains and accidental damage'],
  },
  delivery: {
    leadTimeDaysMin: 5,
    leadTimeDaysMax: 9,
    includesAssembly: true,
    requiresTwoPeople: true,
    oversize: true,
    notes: ['Delivered to the room of your choice.', 'Lift and floor are confirmed at checkout.'],
  },
  launchedAt: SAMPLE_DATES.launchedAt,
  createdAt: SAMPLE_DATES.createdAt,
  updatedAt: SAMPLE_DATES.updatedAt,
  version: 3,
}

const monoSlug = 'mono-l-shaped-sectional'
const monoColour = [
  option(monoSlug, 'colour', 'stone', 'Stone', { swatchHex: '#B9B3A6' }),
  option(monoSlug, 'colour', 'charcoal', 'Charcoal', { swatchHex: '#3B3D3B' }),
  option(monoSlug, 'colour', 'sage', 'Sage', { swatchHex: '#9AA58A' }),
]

export const monoSectional: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-mono-l-shaped-sectional',
  slug: monoSlug,
  sku: 'NS-SOF-2210',
  name: 'Mono L-Shaped Sectional',
  summary: 'A modular sectional with a performance weave that resists stains.',
  description:
    'Mono is a deep, low-profile sectional built from modular units, so it can be reconfigured as the room changes. The performance weave is made from recycled polyester and is designed for households with pets and children.',
  brandId: 'brand-nordhaus',
  categoryId: 'cat-living',
  subcategoryId: 'sub-sofas',
  tags: ['sofa', 'sectional', 'modular', 'performance-fabric'],
  status: 'active',
  pricing: { listPriceMinor: 6_490_000 },
  media: imageSet(monoSlug, [
    { role: 'hero', alt: 'Mono L-shaped sectional in stone performance fabric' },
    { role: 'lifestyle', alt: 'Mono sectional in a living room with a reading lamp' },
    { role: 'detail', alt: 'Performance weave close-up' },
  ]),
  attributes: {
    materials: [
      { kind: 'engineered_wood', description: 'Kiln-dried plywood frame' },
      { kind: 'fabric', description: 'Recycled polyester performance weave' },
    ],
    woodType: 'Engineered (plywood)',
    dimensions: dims(2800, 2000, 780),
    packedDimensions: [dims(1500, 1000, 450), dims(1500, 1000, 450), dims(1200, 500, 300)],
    weightGrams: 72_000,
    finish: { colourName: 'Stone', swatchHex: '#B9B3A6', finish: 'Performance fabric' },
    upholstery: {
      fabric: 'Recycled polyester performance weave',
      fabricCode: 'NS-PW-12',
      cleaningCode: 'W',
      abrasionRubs: 100_000,
      fillMaterial: 'Foam core with polyester wrap',
    },
    roomSuitability: ['living'],
    assembly: { required: true, estimatedMinutes: 40, toolsIncluded: true },
    careInstructions: ['Vacuum weekly.', 'Spot clean with water-based cleaner.', 'Fluff cushions after use.'],
    specs: { seatingCapacity: 5, configuration: 'L-shaped, left-facing', reclining: false, sofaBed: false },
  },
  variantOptions: monoColour,
  variants: variantsFor(
    'NS-SOF-2210',
    [{ axis: 'colour', options: monoColour }],
    () => stock(5, { reorderPoint: 2 }),
  ),
  reviews: reviewSummary([1, 2, 6, 19, 33]),
  flags: { featured: false, bestseller: false },
  warranty: {
    type: 'store',
    months: 12,
    covers: ['Frame', 'Mechanical components'],
    excludes: ['Fabric wear', 'Damage from pets or accidents'],
  },
  delivery: {
    leadTimeDaysMin: 10,
    leadTimeDaysMax: 16,
    includesAssembly: true,
    requiresTwoPeople: true,
    oversize: true,
    notes: ['Sent in three cartons. Plan for staircase and lift access.'],
  },
  launchedAt: '2026-09-10',
  createdAt: '2026-08-28',
  updatedAt: '2026-11-02',
  version: 2,
}

/* ---------- Coffee tables ---------- */

const strataSlug = 'strata-round-coffee-table'
const strataTop = [
  option(strataSlug, 'material', 'travertine', 'Travertine top'),
  option(strataSlug, 'material', 'honed-marble', 'Honed marble top', { priceDeltaMinor: 580_000 }),
]
const strataBase = [
  option(strataSlug, 'finish', 'natural-oak', 'Natural oak base'),
  option(strataSlug, 'finish', 'black-oak', 'Black oak base'),
]

export const strataTable: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-strata-round-coffee-table',
  slug: strataSlug,
  sku: 'TT-CFT-3051',
  name: 'Strata Round Coffee Table',
  summary: 'A round stone top on a sculpted oak base, with a soft honed finish.',
  description:
    'Strata pairs a honed stone top with a hand-shaped solid oak pedestal. The stone is sealed for daily use, and the base is finished with oil so the grain stays visible. Each top varies slightly in veining.',
  brandId: 'brand-terra',
  categoryId: 'cat-living',
  subcategoryId: 'sub-coffee-tables',
  tags: ['coffee-table', 'stone', 'oak', 'round'],
  status: 'active',
  pricing: { listPriceMinor: 3_490_000 },
  media: imageSet(strataSlug, [
    { role: 'hero', alt: 'Strata round coffee table with travertine top and natural oak base' },
    { role: 'lifestyle', alt: 'Strata table placed in front of a sofa' },
    { role: 'detail', alt: 'Travertine grain detail on the table top' },
  ]),
  attributes: {
    materials: [
      { kind: 'stone', description: 'Sealed travertine or honed marble top, 30 mm' },
      { kind: 'solid_wood', description: 'Solid oak pedestal' },
    ],
    woodType: 'Oak',
    dimensions: dims(900, 900, 420),
    packedDimensions: [dims(930, 930, 220)],
    weightGrams: 38_000,
    finish: { colourName: 'Natural oak', swatchHex: '#C9A77C', finish: 'Natural oil' },
    roomSuitability: ['living'],
    assembly: { required: true, estimatedMinutes: 15, toolsIncluded: true },
    careInstructions: [
      'Wipe with a soft damp cloth. Dry immediately.',
      'Use coasters for hot and cold drinks.',
      'Avoid acidic cleaners on stone surfaces.',
    ],
    specs: { shape: 'round', topThicknessMm: 30, maxLoadKg: 40 },
  },
  variantOptions: [...strataTop, ...strataBase],
  variants: variantsFor(
    'TT-CFT-3051',
    [
      { axis: 'material', options: strataTop },
      { axis: 'finish', options: strataBase },
    ],
    () => stock(4, { reorderPoint: 2 }),
  ),
  reviews: reviewSummary([0, 1, 4, 22, 41]),
  flags: { featured: false, bestseller: true },
  warranty: {
    type: 'manufacturer',
    months: 12,
    covers: ['Base joinery', 'Top attachment'],
    excludes: ['Stone chips and cracks from impact', 'Staining from unsealed use'],
  },
  delivery: {
    leadTimeDaysMin: 4,
    leadTimeDaysMax: 7,
    includesAssembly: true,
    requiresTwoPeople: false,
    oversize: false,
    notes: ['Stone top is packed separately for safety.'],
  },
  launchedAt: '2026-04-15',
  createdAt: '2026-03-30',
  updatedAt: '2026-10-21',
  version: 4,
}

const caskSlug = 'cask-rectangular-coffee-table'
const caskSize = [
  option(caskSlug, 'size', 'compact', 'Compact 1000 × 600', { priceDeltaMinor: 0 }),
  option(caskSlug, 'size', 'large', 'Large 1200 × 700', { priceDeltaMinor: 240_000 }),
]
const caskFinish = [
  option(caskSlug, 'finish', 'natural-oil', 'Natural oil'),
  option(caskSlug, 'finish', 'dark-oil', 'Dark walnut oil'),
]

export const caskTable: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-cask-rectangular-coffee-table',
  slug: caskSlug,
  sku: 'OF-CFT-1120',
  name: 'Cask Rectangular Coffee Table',
  summary: 'A solid walnut-veneer table with a lower shelf for books and baskets.',
  description:
    'Cask is a low rectangular table with a solid frame, rounded corners and an open lower shelf. The top is walnut veneer over a stable core, finished in oil that is easy to refresh.',
  brandId: 'brand-oak-form',
  categoryId: 'cat-living',
  subcategoryId: 'sub-coffee-tables',
  tags: ['coffee-table', 'walnut', 'storage-shelf'],
  status: 'active',
  pricing: { listPriceMinor: 1_890_000, discount: { type: 'fixed', value: 150_000 } },
  media: imageSet(caskSlug, [
    { role: 'hero', alt: 'Cask rectangular coffee table in natural oil finish' },
    { role: 'detail', alt: 'Rounded corner and walnut veneer edge' },
    { role: 'dimensions', alt: 'Cask coffee table dimension drawing' },
  ]),
  attributes: {
    materials: [
      { kind: 'engineered_wood', description: 'Walnut veneer over a stable core' },
      { kind: 'solid_wood', description: 'Solid walnut-veneer edging and legs' },
    ],
    woodType: 'Walnut (veneer)',
    dimensions: dims(1200, 700, 420),
    packedDimensions: [dims(1220, 720, 180)],
    weightGrams: 22_000,
    finish: { colourName: 'Natural walnut', swatchHex: '#8B5E3C', finish: 'Oil' },
    roomSuitability: ['living'],
    assembly: { required: true, estimatedMinutes: 20, toolsIncluded: true },
    careInstructions: ['Dust with a dry cloth.', 'Re-oil the top once a year with a wood-safe oil.'],
    specs: { shape: 'rectangular', lowerShelf: true, maxLoadKg: 25 },
  },
  variantOptions: [...caskSize, ...caskFinish],
  variants: variantsFor(
    'OF-CFT-1120',
    [
      { axis: 'size', options: caskSize },
      { axis: 'finish', options: caskFinish },
    ],
    () => stock(14, { reorderPoint: 4 }),
    {
      [caskSize[0].id]: dims(1000, 600, 420),
      [caskSize[1].id]: dims(1200, 700, 420),
    },
  ),
  reviews: reviewSummary([1, 2, 9, 37, 58]),
  flags: { featured: true, bestseller: false },
  warranty: {
    type: 'manufacturer',
    months: 24,
    covers: ['Frame and joinery', 'Veneer adhesion'],
    excludes: ['Surface scratches', 'Heat marks from hot cookware'],
  },
  delivery: {
    leadTimeDaysMin: 3,
    leadTimeDaysMax: 6,
    includesAssembly: true,
    requiresTwoPeople: false,
    oversize: false,
    notes: [],
  },
  launchedAt: '2026-07-10',
  createdAt: '2026-06-18',
  updatedAt: '2026-11-18',
  version: 2,
}

export const LIVING_SAMPLES: Product[] = [alderSofa, monoSectional, strataTable, caskTable]
