// Maps catalogue product IDs to extracted or supplied photos in public/assets/products.
// Only files that exist in public/assets/products are listed.
export const PRODUCT_IMAGES: Readonly<Record<string, string>> = {
  'p-haven': '/assets/products/haven-3-seater-sofa.webp',
  'p-arc': '/assets/products/arc-lounge-chair.webp',
  'p-forma-table': '/assets/products/forma-coffee-table.webp',
  'p-vera-bookshelf': '/assets/products/vera-bookshelf.webp',
  'p-linden-dining': '/assets/products/linden-dining-table.webp',
  'p-vale': '/assets/products/vale-sofa.webp',
  'p-arbor': '/assets/products/arbor-sofa.webp',
  'p-noah': '/assets/products/noah-sofa.webp',
  'p-elara': '/assets/products/elara-sofa.webp',
  'p-forma-side': '/assets/products/forma-side-table.webp',
  'p-orla': '/assets/products/orla-sectional-sofa.webp',
  'p-drift-bed': '/assets/products/drift-bed-frame.webp',
  'p-aster-wardrobe': '/assets/products/aster-wardrobe.webp',
} as const
