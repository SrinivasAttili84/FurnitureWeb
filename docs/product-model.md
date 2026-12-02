# Product data model

The canonical product model lives in `src/domain/product/`. It is independent of React, the storefront's
legacy `Product` type (`src/types/domain.ts`) and the MSW mock API. UI code reads it through projection
functions, so the backend can replace the mock data without touching components.

## Layout

| File | Purpose |
| --- | --- |
| `types.ts` | Types for the aggregate, variants, stock, media, attributes, reviews, delivery and warranty |
| `pricing.ts` | Effective price, discount windows, saving percentage |
| `availability.ts` | Stock-derived availability per variant and per product, next restock date |
| `taxonomy.ts` | Brands, top-level categories and subcategories with room types |
| `validate.ts` | Invariant checks run on every product, including catalogue-wide SKU uniqueness |
| `samples/` | 18 realistic products: two per required type, plus the index exporting `SAMPLE_PRODUCTS` |
| `product.test.ts` | Validation, uniqueness, pricing and availability checks over the samples |

## Field mapping

| Requested field | Model field |
| --- | --- |
| Product ID | `id` (stable, opaque), `slug` (URL) |
| SKU | `sku` (style SKU); each sellable combination has `variants[].sku` |
| Product name, description | `name`, `summary`, `description` |
| Category, subcategory | `categoryId`, `subcategoryId` (taxonomy ids) |
| Brand | `brandId` |
| Price and discount | `pricing.listPriceMinor`, `pricing.discount` (percent 1–90 or fixed paise, optional end date) |
| Product images | `media[]` with role, alt text and sort order |
| Stock availability | `variants[].stock` (`onHand`, `reserved`, `reorderPoint`, `allowBackorder`, `restockDate`), derived `availability` |
| Ratings and reviews | `reviews` (denormalised `ReviewSummary`: count, one-decimal average, 5-bin histogram) |
| Featured, bestseller | `flags.featured`, `flags.bestseller` |
| Material, wood type | `attributes.materials[]`, `attributes.woodType` |
| Dimensions, weight | `attributes.dimensions`, `attributes.packedDimensions[]`, `attributes.weightGrams` (integer mm and grams) |
| Colour and finish | `attributes.finish` and the `colour` / `finish` variant axes |
| Upholstery | `attributes.upholstery` (fabric, code, abrasion rating, fill) |
| Room suitability | `attributes.roomSuitability` |
| Assembly | `attributes.assembly` (required, minutes, tools included) |
| Warranty | `warranty` (type, months, covers, excludes) |
| Care instructions | `attributes.careInstructions[]` |
| Delivery information | `delivery` (lead time range, assembly, two-person handling, oversize, notes) |
| Subcategory-specific facts | `attributes.specs` (extension point, typed as string, number or boolean) |

## Variants

- A **product** is a style. A **variant** is a sellable SKU: one combination of option ids.
- `variantOptions` lists every option once. Each option belongs to one axis: `colour`, `size`,
  `material` or `finish`. It carries a `priceDeltaMinor` and optional `swatchHex`.
- `variantsFor()` builds the cartesian product of the axes. A variant SKU is the style SKU plus the
  option keys, for example `OF-CHR-0410-NATURAL-LINEN`.
- Per-variant overrides are optional: `priceOverrideMinor`, `dimensionsOverride`, `weightOverrideGrams`,
  `barcode`. Each variant has its own stock and status.

## Money, units and dates

- Money is stored as integer paise (`priceMinor`, `listPriceMinor`). Floats never enter the model.
- Dimensions are integer millimetres, weight is integer grams.
- Dates are ISO strings (`YYYY-MM-DD`) or timestamps. No `Date` objects are stored.

## Pricing order

1. Base = `variant.priceOverrideMinor`, otherwise `listPriceMinor` plus the sum of the variant's option deltas.
2. Discount is applied to the base if it is active (`endsAt` in the future, or no end date).
3. Result is never below zero.

## Availability

Each variant is `in_stock`, `low_stock`, `preorder` or `out_of_stock`, derived from
`onHand - reserved` against `reorderPoint`. A product's availability is the best ranking across its
variants (`in_stock` > `low_stock` > `preorder` > `out_of_stock`), or that of one variant when `variantId`
is given.

## Reviews

Reviews are a separate entity in the backend. The product carries only a denormalised `ReviewSummary`,
which the backend recalculates. Listings and cards read the summary and never load reviews.

## Separation from UI

- No React, Redux or router imports in `src/domain/`.
- Components receive projections (for example price, availability and a summary for a card), not the raw aggregate.
- Display strings stay in `src/constants/strings/`. The model holds only data and invariants.

## Versioning and backend integration

- `schemaVersion` identifies the shape. Migrations are written per version step.
- `version` is an integer that increases on each write. Use it for optimistic concurrency (`If-Match`).
- `external?: { source, externalId }` links records from an importer or PIM. Imports upsert on this key,
  which keeps them idempotent.
- `createdAt`, `updatedAt` and `launchedAt` are set by the backend. Samples set them for realism.

## Migrating the storefront

The running storefront still uses the legacy `Product` type in `src/types/domain.ts` with mock data in
`src/mocks/fixtures.ts`. Migration path:

1. Add a pure adapter `toStorefrontProduct(product: Product)` that returns the legacy shape, with a
   `lowestPriceMinor` and an `inStock` flag derived from the model.
2. Point the MSW handlers at `SAMPLE_PRODUCTS` through the adapter.
3. Move components to the projections, then delete the legacy fields once nothing reads them.
4. When the API exists, the same adapter sits on the client, and the response is validated with
   `validateProduct` in development builds.

## Known gaps

- Sample image URLs are placeholders under `/images/catalogue/`. The image pipeline will replace them.
- The model is not yet wired into the running storefront. It is validated by `product.test.ts` and the samples.
- The vitest run was not executed in the authoring sandbox (its Rollup native module is missing there).
  The same checks were run directly with Node type stripping, and all 18 samples pass. Run `npm test` locally to confirm.
