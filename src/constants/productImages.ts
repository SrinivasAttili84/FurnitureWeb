import { assetUrl } from '@/lib/assetUrl'
// Maps catalogue product IDs to extracted or supplied photos in public/assets/products.
// Only files that exist in public/assets/products are listed.
export const PRODUCT_IMAGES: Readonly<Record<string, string>> = {
  'p-haven': assetUrl('assets/products/haven-3-seater-sofa.webp'),
  'p-arc': assetUrl('assets/products/arc-lounge-chair.webp'),
  'p-forma-table': assetUrl('assets/products/forma-coffee-table.webp'),
  'p-vera-bookshelf': assetUrl('assets/products/vera-bookshelf.webp'),
  'p-linden-dining': assetUrl('assets/products/linden-dining-table.webp'),
  'p-vale': assetUrl('assets/products/vale-sofa.webp'),
  'p-arbor': assetUrl('assets/products/arbor-sofa.webp'),
  'p-noah': assetUrl('assets/products/noah-sofa.webp'),
  'p-elara': assetUrl('assets/products/elara-sofa.webp'),
  'p-forma-side': assetUrl('assets/products/forma-side-table.webp'),
  'p-orla': assetUrl('assets/products/orla-sectional-sofa.webp'),
  'p-drift-bed': assetUrl('assets/products/drift-bed-frame.webp'),
  'p-aster-wardrobe': assetUrl('assets/products/aster-wardrobe.webp'),
} as const
