import { VARIANT_AXES, type Product, type Variant, type VariantAxis } from './types.ts'
import { BRANDS, CATEGORIES } from './taxonomy.ts'

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const ISO_DATE = /^\d{4}-\d{2}-\d{2}/

/**
 * Checks the invariants that the type system cannot express. Returns human-readable
 * problems; an empty array means the product is valid. Run on import, in tests and before
 * publishing, so bad data never reaches the storefront.
 */
export function validateProduct(product: Product, allSkus?: Set<string>): string[] {
  const errors: string[] = []
  const fail = (message: string) => errors.push(`${product.slug || product.id}: ${message}`)

  if (!SLUG.test(product.slug)) fail('slug must be lowercase words separated by hyphens')
  if (!product.sku.trim()) fail('style SKU is required')
  if (!product.name.trim()) fail('name is required')
  if (product.summary.trim().length === 0 || product.summary.length > 160) fail('summary must be 1 to 160 characters')
  if (product.description.trim().length < 40) fail('description must be at least 40 characters')

  if (!BRANDS.some((brand) => brand.id === product.brandId)) fail(`unknown brand ${product.brandId}`)
  const category = CATEGORIES.find((node) => node.id === product.categoryId)
  const subcategory = CATEGORIES.find((node) => node.id === product.subcategoryId)
  if (!category || category.parentId !== null) fail('categoryId must reference a top-level category')
  if (!subcategory || subcategory.parentId !== product.categoryId) fail('subcategoryId must belong to categoryId')

  // Pricing
  const { listPriceMinor, discount } = product.pricing
  if (!Number.isInteger(listPriceMinor) || listPriceMinor <= 0) fail('list price must be a positive integer in paise')
  if (discount) {
    if (discount.type === 'percent' && (discount.value < 1 || discount.value > 90)) fail('percent discount must be 1 to 90')
    if (discount.type === 'fixed' && (discount.value <= 0 || discount.value >= listPriceMinor))
      fail('fixed discount must be above zero and below the list price')
    if (discount.startsAt && discount.endsAt && discount.startsAt > discount.endsAt) fail('discount ends before it starts')
  }

  // Media
  const heroCount = product.media.filter((image) => image.role === 'hero').length
  if (heroCount !== 1) fail(`exactly one hero image is required, found ${heroCount}`)
  const orders = product.media.map((image) => image.sortOrder)
  if (new Set(orders).size !== orders.length) fail('image sortOrder values must be unique')
  for (const image of product.media) {
    if (!image.alt.trim()) fail(`image ${image.id} needs alt text`)
  }

  // Attributes
  const { dimensions, weightGrams, roomSuitability, assembly, materials } = product.attributes
  if (![dimensions.lengthMm, dimensions.widthMm, dimensions.heightMm].every((value) => value > 0))
    fail('dimensions must be positive')
  if (weightGrams <= 0) fail('weight must be positive')
  if (roomSuitability.length === 0) fail('at least one room suitability is required')
  if (materials.length === 0) fail('at least one material is required')
  if (product.attributes.packedDimensions.length === 0) fail('at least one packed carton is required')
  if (assembly.required && assembly.estimatedMinutes === undefined) fail('assembly required but no estimate given')
  if (product.attributes.upholstery && product.attributes.upholstery.cleaningCode === undefined)
    fail('upholstery needs a cleaning code')

  // Variant options
  const optionIds = new Set<string>()
  for (const option of product.variantOptions) {
    if (optionIds.has(option.id)) fail(`duplicate option id ${option.id}`)
    optionIds.add(option.id)
    if (!VARIANT_AXES.includes(option.axis)) fail(`unknown axis ${option.axis}`)
  }
  const axesInUse = new Set<VariantAxis>(product.variantOptions.map((option) => option.axis))
  const optionAxis = new Map<string, VariantAxis>(product.variantOptions.map((option) => [option.id, option.axis]))

  // Variants
  const variantIds = new Set<string>()
  const combos = new Set<string>()
  for (const variant of product.variants) {
    validateVariant(variant, axesInUse, optionAxis, fail)
    if (variantIds.has(variant.id)) fail(`duplicate variant id ${variant.id}`)
    variantIds.add(variant.id)
    const combo = [...variant.optionIds].sort().join('|')
    if (combos.has(combo)) fail(`variant ${variant.sku} duplicates another option combination`)
    combos.add(combo)
    if (allSkus) {
      if (allSkus.has(variant.sku)) fail(`SKU ${variant.sku} is used by more than one variant`)
      allSkus.add(variant.sku)
    }
  }
  if (product.variants.length === 0) fail('at least one variant is required')

  // Reviews
  const { count, average, histogram } = product.reviews
  if (histogram.reduce((sum, value) => sum + value, 0) !== count) fail('review histogram must sum to the review count')
  if (average < 0 || average > 5) fail('average rating must be between 0 and 5')

  // Dates
  for (const [name, value] of [
    ['launchedAt', product.launchedAt],
    ['createdAt', product.createdAt],
    ['updatedAt', product.updatedAt],
  ] as const) {
    if (!ISO_DATE.test(value)) fail(`${name} must be an ISO date`)
  }

  return errors
}

function validateVariant(
  variant: Variant,
  axesInUse: Set<VariantAxis>,
  optionAxis: Map<string, VariantAxis>,
  fail: (message: string) => void,
) {
  if (!variant.sku.trim()) fail(`variant ${variant.id} needs a SKU`)
  const axesChosen = variant.optionIds.map((id) => optionAxis.get(id))
  if (axesChosen.some((axis) => axis === undefined)) fail(`variant ${variant.sku} references an unknown option`)
  if (new Set(axesChosen).size !== axesChosen.length) fail(`variant ${variant.sku} picks two options on one axis`)
  for (const axis of axesInUse) {
    if (!axesChosen.includes(axis)) fail(`variant ${variant.sku} is missing a ${axis} option`)
  }
  if (variant.stock.onHand < 0 || variant.stock.reserved < 0) fail(`variant ${variant.sku} has negative stock`)
  if (variant.stock.reserved > variant.stock.onHand) fail(`variant ${variant.sku} reserves more than it holds`)
  if (variant.priceOverrideMinor !== undefined && variant.priceOverrideMinor <= 0)
    fail(`variant ${variant.sku} price override must be positive`)
  if (variant.dimensionsOverride) {
    const d = variant.dimensionsOverride
    if (![d.lengthMm, d.widthMm, d.heightMm].every((value) => value > 0)) fail(`variant ${variant.sku} dimensions must be positive`)
  }
}
