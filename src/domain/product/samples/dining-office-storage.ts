import { SCHEMA_VERSION, type Product } from '../types.ts'
import { SAMPLE_DATES, imageSet, option, reviewSummary, stock, variantsFor } from './helpers.ts'

const dims = (lengthMm: number, widthMm: number, heightMm: number) => ({ lengthMm, widthMm, heightMm })

/* ---------- Dining tables ---------- */

const marrowSlug = 'marrow-extendable-dining-table'
const marrowFinish = [
  option(marrowSlug, 'finish', 'natural-oil', 'Natural oil'),
  option(marrowSlug, 'finish', 'dark-walnut', 'Dark walnut'),
]
const marrowSize = [
  option(marrowSlug, 'size', 'seats-6', '6 seats, 1600 mm', { priceDeltaMinor: 0 }),
  option(marrowSlug, 'size', 'seats-8', '8 seats, 2000 mm', { priceDeltaMinor: 620_000 }),
]

export const marrowTable: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-marrow-extendable-dining-table',
  slug: marrowSlug,
  sku: 'OF-DTB-1600',
  name: 'Marrow Extendable Dining Table',
  summary: 'A solid oak table with two leaves that extend it from six seats to eight.',
  description:
    'Marrow is a solid oak dining table with a central extension mechanism. Two leaves are stored under the top and slide out in seconds. The top is finished in oil for a natural feel, and the legs are set in from the corners for legroom.',
  brandId: 'brand-oak-form',
  categoryId: 'cat-dining',
  subcategoryId: 'sub-dining-tables',
  tags: ['dining-table', 'extendable', 'solid-oak'],
  status: 'active',
  pricing: { listPriceMinor: 3_190_000, discount: { type: 'percent', value: 8 } },
  media: imageSet(marrowSlug, [
    { role: 'hero', alt: 'Marrow extendable dining table in natural oil, six seats' },
    { role: 'lifestyle', alt: 'Marrow table extended to eight seats in a dining room' },
    { role: 'detail', alt: 'Extension mechanism under the Marrow table top' },
    { role: 'dimensions', alt: 'Marrow table dimension drawing with extension' },
  ]),
  attributes: {
    materials: [{ kind: 'solid_wood', description: 'Solid oak top, legs and leaves' }],
    woodType: 'Oak',
    dimensions: dims(1600, 900, 760),
    packedDimensions: [dims(1620, 320, 260), dims(1220, 320, 260)],
    weightGrams: 64_000,
    finish: { colourName: 'Natural oak', swatchHex: '#C9A77C', finish: 'Natural oil' },
    roomSuitability: ['dining'],
    assembly: { required: true, estimatedMinutes: 60, toolsIncluded: true },
    careInstructions: [
      'Use placemats and coasters.',
      'Wipe spills at once with a damp cloth, then dry.',
      'Re-oil the top every six months.',
    ],
    specs: { extendable: true, leaves: 2, seatsBase: 6, seatsExtended: 8, maxLoadKg: 120 },
  },
  variantOptions: [...marrowFinish, ...marrowSize],
  variants: variantsFor(
    'OF-DTB-1600',
    [
      { axis: 'finish', options: marrowFinish },
      { axis: 'size', options: marrowSize },
    ],
    () => stock(5, { reorderPoint: 2 }),
    {
      [marrowSize[0].id]: dims(1600, 900, 760),
      [marrowSize[1].id]: dims(2000, 900, 760),
    },
  ),
  reviews: reviewSummary([1, 2, 9, 31, 47]),
  flags: { featured: false, bestseller: false },
  warranty: {
    type: 'manufacturer',
    months: 60,
    covers: ['Top, legs and extension mechanism'],
    excludes: ['Natural timber movement', 'Heat marks from cookware'],
  },
  delivery: {
    leadTimeDaysMin: 6,
    leadTimeDaysMax: 10,
    includesAssembly: true,
    requiresTwoPeople: true,
    oversize: true,
    notes: ['Table is delivered flat-packed and assembled on site.'],
  },
  launchedAt: '2026-02-14',
  createdAt: '2026-01-22',
  updatedAt: '2026-10-12',
  version: 4,
}

const haldenSlug = 'halden-round-dining-table'
const haldenTop = [
  option(haldenSlug, 'material', 'sintered-stone', 'Sintered stone top'),
  option(haldenSlug, 'material', 'oak-top', 'Oak top', { priceDeltaMinor: -350_000 }),
]
const haldenBase = [
  option(haldenSlug, 'finish', 'brushed-steel', 'Brushed steel base', { swatchHex: '#9DA1A3' }),
  option(haldenSlug, 'finish', 'matte-black', 'Matte black base', { swatchHex: '#1F2121' }),
]

export const haldenTable: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-halden-round-dining-table',
  slug: haldenSlug,
  sku: 'TT-DTB-1200',
  name: 'Halden Round Dining Table',
  summary: 'A 1200 mm round table with a sintered stone top and a sculptural steel base.',
  description:
    'Halden seats four comfortably around a sintered stone top that resists heat, scratches and stains. The base is a single cast-steel pedestal that leaves legroom clear of the top. An oak-top version is also available.',
  brandId: 'brand-terra',
  categoryId: 'cat-dining',
  subcategoryId: 'sub-dining-tables',
  tags: ['dining-table', 'round', 'sintered-stone', 'steel'],
  status: 'active',
  pricing: { listPriceMinor: 2_790_000 },
  media: imageSet(haldenSlug, [
    { role: 'hero', alt: 'Halden round dining table with sintered stone top and steel base' },
    { role: 'lifestyle', alt: 'Halden table set for four in a dining room' },
    { role: 'detail', alt: 'Pedestal base joint detail' },
  ]),
  attributes: {
    materials: [
      { kind: 'stone', description: 'Sintered stone top, 12 mm' },
      { kind: 'metal', description: 'Cast steel pedestal base' },
    ],
    dimensions: dims(1200, 1200, 750),
    packedDimensions: [dims(1220, 1220, 180), dims(900, 300, 120)],
    weightGrams: 46_000,
    finish: { colourName: 'Brushed steel', swatchHex: '#9DA1A3', finish: 'Powder coat' },
    roomSuitability: ['dining'],
    assembly: { required: true, estimatedMinutes: 30, toolsIncluded: true },
    careInstructions: ['Clean with warm water and a mild detergent.', 'Do not place hot pans directly on the base.'],
    specs: { shape: 'round', seatsBase: 4, pedestal: true, maxLoadKg: 60 },
  },
  variantOptions: [...haldenTop, ...haldenBase],
  variants: variantsFor(
    'TT-DTB-1200',
    [
      { axis: 'material', options: haldenTop },
      { axis: 'finish', options: haldenBase },
    ],
    (ids) => stock(ids.includes(haldenTop[1].id) ? 6 : 3, { reorderPoint: 2 }),
  ),
  reviews: reviewSummary([0, 1, 6, 20, 33]),
  flags: { featured: true, bestseller: false },
  warranty: {
    type: 'manufacturer',
    months: 24,
    covers: ['Base and fixings', 'Stone top against manufacturing defects'],
    excludes: ['Chips from impact', 'Scratches on the steel finish from abrasive cleaners'],
  },
  delivery: {
    leadTimeDaysMin: 5,
    leadTimeDaysMax: 9,
    includesAssembly: true,
    requiresTwoPeople: true,
    oversize: false,
    notes: ['The stone top is packed separately for safety.'],
  },
  launchedAt: '2026-08-20',
  createdAt: '2026-08-02',
  updatedAt: '2026-11-11',
  version: 2,
}

/* ---------- Chairs ---------- */

const ashSlug = 'ash-dining-chair'
const ashFabric = [
  option(ashSlug, 'colour', 'natural-linen', 'Natural linen', { swatchHex: '#D8CDB8' }),
  option(ashSlug, 'colour', 'olive-linen', 'Olive linen', { swatchHex: '#6B6B3A' }),
]

export const ashChair: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-ash-dining-chair',
  slug: ashSlug,
  sku: 'OF-CHR-0410',
  name: 'Ash Dining Chair',
  summary: 'A bent-ash frame with a padded linen seat, comfortable for long meals.',
  description:
    'The Ash chair has a frame of steam-bent ash and an upholstered seat with a gentle backward slope. The back is shaped to support the lower spine. Seats are removable for cleaning.',
  brandId: 'brand-oak-form',
  categoryId: 'cat-dining',
  subcategoryId: 'sub-chairs',
  tags: ['chair', 'dining-chair', 'ash', 'linen'],
  status: 'active',
  pricing: { listPriceMinor: 890_000 },
  media: imageSet(ashSlug, [
    { role: 'hero', alt: 'Ash dining chair in natural linen' },
    { role: 'detail', alt: 'Steam-bent ash back rail detail' },
    { role: 'dimensions', alt: 'Ash dining chair dimension drawing' },
  ]),
  attributes: {
    materials: [
      { kind: 'solid_wood', description: 'Steam-bent ash frame' },
      { kind: 'fabric', description: 'Linen-blend seat cover over foam' },
    ],
    woodType: 'Ash',
    dimensions: dims(480, 540, 820),
    packedDimensions: [dims(500, 260, 580)],
    weightGrams: 5_200,
    finish: { colourName: 'Natural ash', swatchHex: '#D9C7A8', finish: 'Clear lacquer' },
    upholstery: {
      fabric: 'Linen blend',
      fabricCode: 'OF-LN-02',
      cleaningCode: 'W',
      abrasionRubs: 30_000,
      fillMaterial: 'High-density foam',
    },
    roomSuitability: ['dining', 'office'],
    assembly: { required: true, estimatedMinutes: 10, toolsIncluded: true },
    careInstructions: ['Vacuum the seat fabric monthly.', 'Remove the seat cover and wash at 30°C if needed.'],
    specs: { seatHeightMm: 460, armrests: false, stackable: false, maxLoadKg: 130 },
  },
  variantOptions: ashFabric,
  variants: variantsFor(
    'OF-CHR-0410',
    [{ axis: 'colour', options: ashFabric }],
    (ids) => stock(ids.includes(ashFabric[1].id) ? 10 : 18, { reorderPoint: 4 }),
  ),
  reviews: reviewSummary([1, 2, 8, 40, 96]),
  flags: { featured: false, bestseller: true },
  warranty: {
    type: 'manufacturer',
    months: 24,
    covers: ['Frame joints and finish'],
    excludes: ['Fabric wear and staining'],
  },
  delivery: {
    leadTimeDaysMin: 3,
    leadTimeDaysMax: 6,
    includesAssembly: true,
    requiresTwoPeople: false,
    oversize: false,
    notes: ['Chairs are packed in sets of four where ordered together.'],
  },
  launchedAt: SAMPLE_DATES.launchedAt,
  createdAt: SAMPLE_DATES.createdAt,
  updatedAt: '2026-11-05',
  version: 5,
}

const bramblesSlug = 'bramble-upholstered-armchair'
const bramblesColour = [
  option(bramblesSlug, 'colour', 'cream', 'Cream bouclé', { swatchHex: '#EFE8DA' }),
  option(bramblesSlug, 'colour', 'rust', 'Rust velvet', { swatchHex: '#9A5A3C' }),
  option(bramblesSlug, 'colour', 'navy', 'Navy velvet', { swatchHex: '#2F3A4F' }),
]

export const bramblesChair: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-bramble-upholstered-armchair',
  slug: bramblesSlug,
  sku: 'NS-CHR-6100',
  name: 'Bramble Upholstered Armchair',
  summary: 'A compact armchair with a curved back, usable in a living room or a study.',
  description:
    'Bramble is a compact armchair with a curved back and arms that sit at a comfortable height for reading. The frame is built from beech and the seat has a wrapped spring base. It is available in three fabrics.',
  brandId: 'brand-nordhaus',
  categoryId: 'cat-dining',
  subcategoryId: 'sub-chairs',
  tags: ['armchair', 'chair', 'velvet', 'reading-chair'],
  status: 'active',
  pricing: { listPriceMinor: 1_850_000 },
  media: imageSet(bramblesSlug, [
    { role: 'hero', alt: 'Bramble armchair in cream bouclé' },
    { role: 'lifestyle', alt: 'Bramble armchair beside a reading lamp' },
    { role: 'detail', alt: 'Velvet texture on the Bramble armrest' },
  ]),
  attributes: {
    materials: [
      { kind: 'solid_wood', description: 'Beech frame' },
      { kind: 'fabric', description: 'Upholstery in bouclé or velvet over foam' },
    ],
    woodType: 'Beech',
    dimensions: dims(780, 820, 820),
    packedDimensions: [dims(800, 380, 420)],
    weightGrams: 16_500,
    finish: { colourName: 'Cream', swatchHex: '#EFE8DA', finish: 'Fabric' },
    upholstery: {
      fabric: 'Bouclé or velvet, per colourway',
      fabricCode: 'NS-UP-61',
      cleaningCode: 'S',
      abrasionRubs: 50_000,
      fillMaterial: 'Foam with fibre wrap',
    },
    roomSuitability: ['living', 'office'],
    assembly: { required: true, estimatedMinutes: 25, toolsIncluded: true },
    careInstructions: ['Vacuum fabric weekly.', 'Spot clean with solvent-based cleaner.', 'Brush velvet in one direction.'],
    specs: { armrests: true, reclining: false, seatHeightMm: 440, maxLoadKg: 150 },
  },
  variantOptions: bramblesColour,
  variants: variantsFor(
    'NS-CHR-6100',
    [{ axis: 'colour', options: bramblesColour }],
    (ids) => stock(ids.includes(bramblesColour[1].id) ? 0 : 7, { reorderPoint: 2, restockDate: '2027-01-08' }),
  ),
  reviews: reviewSummary([0, 3, 9, 21, 27]),
  flags: { featured: false, bestseller: false },
  warranty: {
    type: 'store',
    months: 12,
    covers: ['Frame and springs'],
    excludes: ['Fabric pilling and wear', 'Staining'],
  },
  delivery: {
    leadTimeDaysMin: 5,
    leadTimeDaysMax: 9,
    includesAssembly: false,
    requiresTwoPeople: false,
    oversize: false,
    notes: ['Legs fit with a few turns. No tools are needed.'],
  },
  launchedAt: '2026-10-03',
  createdAt: '2026-09-11',
  updatedAt: '2026-11-24',
  version: 2,
}

/* ---------- Office desks ---------- */

const solSlug = 'sol-height-adjustable-desk'
const solSize = [
  option(solSlug, 'size', '1400', '1400 × 700 mm', { priceDeltaMinor: 0 }),
  option(solSlug, 'size', '1600', '1600 × 800 mm', { priceDeltaMinor: 380_000 }),
]
const solFinish = [
  option(solSlug, 'finish', 'oak', 'Oak top'),
  option(solSlug, 'finish', 'white', 'White top'),
]

export const solDesk: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-sol-height-adjustable-desk',
  slug: solSlug,
  sku: 'OF-DSK-7140',
  name: 'Sol Height-Adjustable Desk',
  summary: 'An electric sit-stand desk with memory presets and a cable tray.',
  description:
    'Sol moves between 650 and 1300 mm with a dual-motor frame that is quiet in use. Four memory presets remember your favourite heights. The top has an anti-collision sensor and a cable tray under the surface.',
  brandId: 'brand-oak-form',
  categoryId: 'cat-office',
  subcategoryId: 'sub-office-desks',
  tags: ['desk', 'standing-desk', 'electric', 'home-office'],
  status: 'active',
  pricing: { listPriceMinor: 3_490_000, discount: { type: 'fixed', value: 200_000, endsAt: '2026-12-15' } },
  media: imageSet(solSlug, [
    { role: 'hero', alt: 'Sol height-adjustable desk in oak, seated height' },
    { role: 'lifestyle', alt: 'Sol desk at standing height in a home office' },
    { role: 'detail', alt: 'Control panel with memory presets' },
    { role: 'dimensions', alt: 'Sol desk height range diagram' },
  ]),
  attributes: {
    materials: [
      { kind: 'engineered_wood', description: 'Engineered oak or white top, 25 mm' },
      { kind: 'metal', description: 'Steel dual-motor frame' },
    ],
    woodType: 'Engineered (oak veneer)',
    dimensions: dims(1400, 700, 650),
    packedDimensions: [dims(1420, 260, 160), dims(1420, 260, 160), dims(900, 200, 120)],
    weightGrams: 41_000,
    finish: { colourName: 'Oak', swatchHex: '#C9A77C', finish: 'Matte laminate' },
    roomSuitability: ['office'],
    assembly: { required: true, estimatedMinutes: 45, toolsIncluded: true },
    careInstructions: ['Wipe the top with a damp cloth.', 'Keep the frame clear of debris to protect the lift.'],
    specs: { heightRangeMm: '650 to 1300', motors: 2, presets: 4, loadCapacityKg: 80, collisionSensor: true },
  },
  variantOptions: [...solSize, ...solFinish],
  variants: variantsFor(
    'OF-DSK-7140',
    [
      { axis: 'size', options: solSize },
      { axis: 'finish', options: solFinish },
    ],
    () => stock(6, { reorderPoint: 2 }),
    {
      [solSize[0].id]: dims(1400, 700, 650),
      [solSize[1].id]: dims(1600, 800, 650),
    },
  ),
  reviews: reviewSummary([2, 4, 14, 38, 72]),
  flags: { featured: true, bestseller: true },
  warranty: {
    type: 'manufacturer',
    months: 60,
    covers: ['Motors and controller', 'Frame'],
    excludes: ['Damage from overloading', 'Top scratches from sharp objects'],
  },
  delivery: {
    leadTimeDaysMin: 4,
    leadTimeDaysMax: 8,
    includesAssembly: false,
    requiresTwoPeople: false,
    oversize: false,
    notes: ['Assembly can be booked. Two people are needed to lift the top onto the frame.'],
  },
  launchedAt: '2026-04-28',
  createdAt: '2026-04-02',
  updatedAt: '2026-10-29',
  version: 4,
}

const ledgerSlug = 'ledger-writing-desk'
const ledgerFinish = [
  option(ledgerSlug, 'finish', 'walnut', 'Walnut veneer'),
  option(ledgerSlug, 'finish', 'ash', 'Limed ash'),
]

export const ledgerDesk: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-ledger-writing-desk',
  slug: ledgerSlug,
  sku: 'TT-DSK-1400',
  name: 'Ledger Writing Desk',
  summary: 'A solid-framed writing desk with two drawers and a cable tray.',
  description:
    'Ledger is a fixed-height writing desk on a solid timber frame. Two drawers with metal runners hold stationery, and the cable tray keeps chargers tidy. It suits a bedroom study or a corner of a living room.',
  brandId: 'brand-terra',
  categoryId: 'cat-office',
  subcategoryId: 'sub-office-desks',
  tags: ['desk', 'writing-desk', 'drawers', 'solid-frame'],
  status: 'active',
  pricing: { listPriceMinor: 1_890_000 },
  media: imageSet(ledgerSlug, [
    { role: 'hero', alt: 'Ledger writing desk in walnut veneer' },
    { role: 'detail', alt: 'Drawer front and metal pull on the Ledger desk' },
  ]),
  attributes: {
    materials: [
      { kind: 'solid_wood', description: 'Solid timber frame and legs' },
      { kind: 'engineered_wood', description: 'Veneered top and drawer panels' },
    ],
    woodType: 'Walnut or ash veneer',
    dimensions: dims(1400, 650, 760),
    packedDimensions: [dims(1420, 280, 200), dims(900, 300, 120)],
    weightGrams: 33_000,
    finish: { colourName: 'Walnut', swatchHex: '#8B5E3C', finish: 'Oil and wax' },
    roomSuitability: ['office', 'bedroom'],
    assembly: { required: true, estimatedMinutes: 90, toolsIncluded: true },
    careInstructions: ['Dust with a dry cloth.', 'Re-wax the top twice a year.'],
    specs: { drawers: 2, cableTray: true, fixedHeight: true, loadCapacityKg: 40 },
  },
  variantOptions: ledgerFinish,
  variants: variantsFor(
    'TT-DSK-1400',
    [{ axis: 'finish', options: ledgerFinish }],
    () => stock(8, { reorderPoint: 3 }),
  ),
  reviews: reviewSummary([0, 1, 4, 18, 29]),
  flags: { featured: false, bestseller: false },
  warranty: {
    type: 'manufacturer',
    months: 24,
    covers: ['Frame, drawer runners and joinery'],
    excludes: ['Finish wear', 'Scratches from keys or tools'],
  },
  delivery: {
    leadTimeDaysMin: 5,
    leadTimeDaysMax: 8,
    includesAssembly: false,
    requiresTwoPeople: false,
    oversize: false,
    notes: [],
  },
  launchedAt: '2026-09-25',
  createdAt: '2026-09-09',
  updatedAt: '2026-11-16',
  version: 2,
}

/* ---------- Bookshelves ---------- */

const latticeSlug = 'lattice-bookshelf'
const latticeColour = [
  option(latticeSlug, 'colour', 'sand', 'Sand', { swatchHex: '#E9E0D2' }),
  option(latticeSlug, 'colour', 'charcoal', 'Charcoal', { swatchHex: '#292B29' }),
]

export const latticeShelf: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-lattice-bookshelf',
  slug: latticeSlug,
  sku: 'NS-BSH-5200',
  name: 'Lattice Bookshelf',
  summary: 'An open 5-shelf bookcase with a lattice back that adds shadow and depth.',
  description:
    'Lattice is an open bookcase with five adjustable shelves and a grid-patterned back panel. Shelves are supported by pins that can be repositioned. A single anti-tip fixing is included.',
  brandId: 'brand-nordhaus',
  categoryId: 'cat-storage',
  subcategoryId: 'sub-bookshelves',
  tags: ['bookshelf', 'open-shelving', 'lattice'],
  status: 'active',
  pricing: { listPriceMinor: 1_590_000 },
  media: imageSet(latticeSlug, [
    { role: 'hero', alt: 'Lattice bookshelf in sand lacquer' },
    { role: 'lifestyle', alt: 'Lattice shelves holding books and ceramics' },
    { role: 'detail', alt: 'Lattice back panel detail' },
  ]),
  attributes: {
    materials: [{ kind: 'composite', description: 'Lacquered MDF with a laser-cut back panel' }],
    woodType: 'Engineered (MDF)',
    dimensions: dims(900, 350, 1800),
    packedDimensions: [dims(1820, 360, 200)],
    weightGrams: 27_000,
    finish: { colourName: 'Sand', swatchHex: '#E9E0D2', finish: 'Matte lacquer' },
    roomSuitability: ['living', 'storage', 'office'],
    assembly: { required: true, estimatedMinutes: 50, toolsIncluded: true },
    careInstructions: ['Dust with a dry cloth.', 'Clean lacquer with a soft damp cloth.'],
    specs: { shelves: 5, adjustableShelves: true, backPanel: 'lattice', maxShelfLoadKg: 15, antiTipFixing: true },
  },
  variantOptions: latticeColour,
  variants: variantsFor(
    'NS-BSH-5200',
    [{ axis: 'colour', options: latticeColour }],
    () => stock(12, { reorderPoint: 4 }),
  ),
  reviews: reviewSummary([1, 3, 11, 44, 81]),
  flags: { featured: true, bestseller: false },
  warranty: {
    type: 'store',
    months: 12,
    covers: ['Shelves, pins and frame'],
    excludes: ['Overloading shelves', 'Damage from unsecured installation'],
  },
  delivery: {
    leadTimeDaysMin: 4,
    leadTimeDaysMax: 7,
    includesAssembly: false,
    requiresTwoPeople: true,
    oversize: true,
    notes: ['Tall unit. Secure to the wall with the supplied anti-tip kit.'],
  },
  launchedAt: '2026-10-25',
  createdAt: '2026-10-10',
  updatedAt: '2026-11-27',
  version: 2,
}

const veraSlug = 'vera-ladder-bookshelf'
const veraFinish = [
  option(veraSlug, 'finish', 'natural-oak', 'Natural oak'),
  option(veraSlug, 'finish', 'smoked-oak', 'Smoked oak'),
]

export const veraShelf: Product = {
  schemaVersion: SCHEMA_VERSION,
  id: 'prd-vera-ladder-bookshelf',
  slug: veraSlug,
  sku: 'OF-BSH-1800',
  name: 'Vera Ladder Bookshelf',
  summary: 'A leaning oak ladder shelf for books, plants and small storage boxes.',
  description:
    'Vera leans against the wall on a solid oak frame, giving five tiers of display space with a small footprint. The shelves are fixed and rounded at the front edge. The unit can be leaned against a wall or fixed with a wall plate.',
  brandId: 'brand-oak-form',
  categoryId: 'cat-storage',
  subcategoryId: 'sub-bookshelves',
  tags: ['bookshelf', 'ladder', 'oak', 'plants'],
  status: 'active',
  pricing: { listPriceMinor: 1_890_000 },
  media: imageSet(veraSlug, [
    { role: 'hero', alt: 'Vera ladder bookshelf in natural oak' },
    { role: 'lifestyle', alt: 'Vera shelf holding plants and books in a corner' },
    { role: 'dimensions', alt: 'Vera ladder shelf dimension drawing' },
  ]),
  attributes: {
    materials: [{ kind: 'solid_wood', description: 'Solid oak frame and shelves' }],
    woodType: 'Oak',
    dimensions: dims(600, 330, 1800),
    packedDimensions: [dims(1820, 150, 200)],
    weightGrams: 19_000,
    finish: { colourName: 'Natural oak', swatchHex: '#C9A77C', finish: 'Hard wax oil' },
    roomSuitability: ['living', 'storage'],
    assembly: { required: true, estimatedMinutes: 35, toolsIncluded: true },
    careInstructions: ['Dust with a dry cloth.', 'Refresh the oil finish once a year.'],
    specs: { shelves: 5, leaning: true, wallFixingKitIncluded: true, maxShelfLoadKg: 12 },
  },
  variantOptions: veraFinish,
  variants: variantsFor(
    'OF-BSH-1800',
    [{ axis: 'finish', options: veraFinish }],
    () => stock(9, { reorderPoint: 3 }),
  ),
  reviews: reviewSummary([0, 2, 6, 25, 52]),
  flags: { featured: false, bestseller: true },
  warranty: {
    type: 'manufacturer',
    months: 24,
    covers: ['Frame and shelf joinery'],
    excludes: ['Natural timber variations', 'Overloading'],
  },
  delivery: {
    leadTimeDaysMin: 3,
    leadTimeDaysMax: 6,
    includesAssembly: false,
    requiresTwoPeople: false,
    oversize: false,
    notes: [],
  },
  launchedAt: '2026-03-18',
  createdAt: '2026-02-27',
  updatedAt: '2026-10-07',
  version: 3,
}

export const DINING_OFFICE_STORAGE_SAMPLES: Product[] = [
  marrowTable,
  haldenTable,
  ashChair,
  bramblesChair,
  solDesk,
  ledgerDesk,
  latticeShelf,
  veraShelf,
]
