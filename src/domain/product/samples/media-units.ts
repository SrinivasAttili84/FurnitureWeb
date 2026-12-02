import { SCHEMA_VERSION, type Product } from '../types.ts'
import { SAMPLE_DATES, imageSet, option, reviewSummary, stock, variantsFor } from './helpers.ts'

const dims = (lengthMm: number, widthMm: number, heightMm: number) => ({ lengthMm, widthMm, heightMm })

const ledgerSlug = 'ledger-low-tv-unit'
const ledgerSize = [
  option(ledgerSlug, 'size', '1500', '1500 mm', { priceDeltaMinor: -300_000 }),
  option(ledgerSlug, 'size', '1800', '1800 mm'),
]
const ledgerFinish = [
  option(ledgerSlug, 'finish', 'natural-oak', 'Natural oak'),
  option(ledgerSlug, 'finish', 'smoked-oak', 'Smoked oak'),
]

export const ledgerTvUnit: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-ledger-low-tv-unit',
  slug: ledgerSlug,
  sku: 'OF-TVU-1801',
  name: 'Ledger Low TV Unit',
  summary: 'A low oak media unit with two drawers, open shelves and cable management.',
  description:
    'Ledger keeps the TV low and the room calm. Two soft-close drawers hold consoles and remotes, while the open shelves display books and plants. A channel behind the unit routes cables out of sight.',
  brandId: 'brand-oak-form',
  categoryId: 'cat-living',
  subcategoryId: 'sub-tv-units',
  tags: ['tv-unit', 'oak', 'media-unit', 'cable-management'],
  status: 'active',
  pricing: { listPriceMinor: 3_190_000, discount: { type: 'percent', value: 5 } },
  media: imageSet(ledgerSlug, [
    { role: 'hero', alt: 'Ledger low TV unit in natural oak under a wall-mounted television' },
    { role: 'lifestyle', alt: 'Ledger TV unit styled with books and a plant' },
    { role: 'detail', alt: 'Soft-close drawer detail on the Ledger unit' },
    { role: 'dimensions', alt: 'Ledger TV unit dimension drawing' },
  ]),
  attributes: {
    materials: [
      { kind: 'solid_wood', description: 'Solid oak frame and drawer fronts' },
      { kind: 'engineered_wood', description: 'Oak veneer carcass panels' },
    ],
    woodType: 'Oak',
    dimensions: dims(1800, 420, 500),
    packedDimensions: [dims(1820, 440, 260), dims(1100, 440, 260)],
    weightGrams: 46_000,
    finish: { colourName: 'Natural oak', swatchHex: '#C9A77C', finish: 'Hard wax oil' },
    roomSuitability: ['living'],
    assembly: { required: true, estimatedMinutes: 60, toolsIncluded: true, instructionsUrl: '/docs/ledger-tv-unit.pdf' },
    careInstructions: [
      'Dust with a dry microfibre cloth.',
      'Clean marks with a damp cloth, then dry immediately.',
      'Refresh the oil finish once a year.',
    ],
    specs: {
      drawers: 2,
      openShelves: 2,
      cableManagement: true,
      maxTvSizeInches: 75,
      wallFixingRequired: true,
    },
  },
  variantOptions: [...ledgerSize, ...ledgerFinish],
  variants: variantsFor(
    'OF-TVU-1801',
    [
      { axis: 'size', options: ledgerSize },
      { axis: 'finish', options: ledgerFinish },
    ],
    (ids) => stock(ids.includes(ledgerSize[0].id) ? 6 : 9, { reorderPoint: 3 }),
    {
      [ledgerSize[0].id]: dims(1500, 420, 500),
      [ledgerSize[1].id]: dims(1800, 420, 500),
    },
  ),
  reviews: reviewSummary([1, 3, 12, 41, 66]),
  flags: { featured: true, bestseller: true },
  warranty: {
    type: 'manufacturer',
    months: 24,
    covers: ['Drawer runners and soft-close mechanism', 'Carcass joinery'],
    excludes: ['Damage from wall-fixing errors', 'Heat damage from electronics'],
  },
  delivery: {
    leadTimeDaysMin: 5,
    leadTimeDaysMax: 8,
    includesAssembly: true,
    requiresTwoPeople: true,
    oversize: false,
    notes: ['Wall fixing is not included. Our team can book it as an add-on.'],
  },
  launchedAt: SAMPLE_DATES.launchedAt,
  createdAt: SAMPLE_DATES.createdAt,
  updatedAt: '2026-11-20',
  version: 5,
}

const vellumSlug = 'vellum-wall-mounted-tv-unit'
const vellumFinish = [
  option(vellumSlug, 'finish', 'matte-white', 'Matte white', { swatchHex: '#F2EEE6' }),
  option(vellumSlug, 'finish', 'warm-grey', 'Warm grey', { swatchHex: '#8E8A82' }),
]

export const vellumTvUnit: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-vellum-wall-mounted-tv-unit',
  slug: vellumSlug,
  sku: 'NS-TVU-4000',
  name: 'Vellum Wall-Mounted TV Unit',
  summary: 'A floating media unit with one drawer and a concealed wall bracket.',
  description:
    'Vellum floats above the floor, which makes a small room feel larger. The lacquered MDF body has a single soft-close drawer, and the wall bracket is concealed behind the top panel. A mounting kit is included.',
  brandId: 'brand-nordhaus',
  categoryId: 'cat-living',
  subcategoryId: 'sub-tv-units',
  tags: ['tv-unit', 'wall-mounted', 'floating', 'compact'],
  status: 'active',
  pricing: { listPriceMinor: 1_690_000 },
  media: imageSet(vellumSlug, [
    { role: 'hero', alt: 'Vellum wall-mounted TV unit in matte white' },
    { role: 'lifestyle', alt: 'Vellum unit below a wall-mounted television in a small living room' },
  ]),
  attributes: {
    materials: [{ kind: 'composite', description: 'Lacquered MDF with powder-coated steel bracket' }],
    woodType: 'Engineered (MDF)',
    dimensions: dims(1600, 350, 380),
    packedDimensions: [dims(1620, 370, 170)],
    weightGrams: 19_500,
    finish: { colourName: 'Matte white', swatchHex: '#F2EEE6', finish: 'Matte lacquer' },
    roomSuitability: ['living'],
    assembly: { required: true, estimatedMinutes: 45, toolsIncluded: false },
    careInstructions: ['Wipe with a soft damp cloth.', 'Do not use abrasive cleaners on lacquer.'],
    specs: { drawers: 1, wallMounted: true, mountingKitIncluded: true, maxTvSizeInches: 65, maxLoadKg: 35 },
  },
  variantOptions: vellumFinish,
  variants: variantsFor(
    'NS-TVU-4000',
    [{ axis: 'finish', options: vellumFinish }],
    () => stock(11, { reorderPoint: 4 }),
  ),
  reviews: reviewSummary([0, 2, 8, 24, 30]),
  flags: { featured: false, bestseller: false },
  warranty: {
    type: 'store',
    months: 12,
    covers: ['Bracket and fixings when installed per the guide'],
    excludes: ['Wall damage', 'Overloading beyond the rated weight'],
  },
  delivery: {
    leadTimeDaysMin: 4,
    leadTimeDaysMax: 7,
    includesAssembly: false,
    requiresTwoPeople: false,
    oversize: false,
    notes: ['A tools-required install is not included in standard delivery.'],
  },
  launchedAt: '2026-08-01',
  createdAt: '2026-07-14',
  updatedAt: '2026-10-09',
  version: 2,
}

export const MEDIA_UNIT_SAMPLES: Product[] = [ledgerTvUnit, vellumTvUnit]
