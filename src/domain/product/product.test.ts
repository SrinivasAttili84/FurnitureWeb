import { describe, expect, it } from 'vitest'
import { SAMPLE_PRODUCTS } from './samples/index.ts'
import { effectivePriceMinor } from './pricing.ts'
import { productAvailability } from './availability.ts'
import { validateProduct } from './validate.ts'
import type { Product } from './types.ts'

describe('sample catalogue', () => {
  it('contains 18 products', () => {
    expect(SAMPLE_PRODUCTS).toHaveLength(18)
  })

  it('every sample passes validation', () => {
    const skus = new Set<string>()
    for (const product of SAMPLE_PRODUCTS) {
      expect(validateProduct(product, skus), product.slug).toEqual([])
    }
  })

  it('has unique product ids, slugs and SKUs', () => {
    const unique = (values: string[]) => new Set(values).size === values.length
    expect(unique(SAMPLE_PRODUCTS.map((p) => p.id))).toBe(true)
    expect(unique(SAMPLE_PRODUCTS.map((p) => p.slug))).toBe(true)
    expect(unique(SAMPLE_PRODUCTS.map((p) => p.sku))).toBe(true)
  })

  it('covers all nine required subcategories with at least one product each', () => {
    const subs = new Set(SAMPLE_PRODUCTS.map((p) => p.subcategoryId))
    for (const id of [
      'sub-sofas', 'sub-beds', 'sub-dining-tables', 'sub-chairs', 'sub-wardrobes',
      'sub-tv-units', 'sub-coffee-tables', 'sub-office-desks', 'sub-bookshelves',
    ]) {
      expect(subs.has(id), id).toBe(true)
    }
  })
})

describe('effectivePriceMinor', () => {
  const product = SAMPLE_PRODUCTS.find((p) => p.slug === 'marrow-extendable-dining-table') as Product
  const base = product.variants[0]

  it('applies the percent discount to list price when active', () => {
    const price = effectivePriceMinor(product, base, new Date('2026-12-01T00:00:00Z'))
    expect(price).toBe(Math.round(product.pricing.listPriceMinor * 0.92))
  })

  it('never returns a negative or zero price', () => {
    for (const p of SAMPLE_PRODUCTS) {
      for (const v of p.variants) {
        expect(effectivePriceMinor(p, v, new Date('2026-12-01T00:00:00Z'))).toBeGreaterThan(0)
      }
    }
  })
})

describe('productAvailability', () => {
  it('reports in_stock for a well-stocked product', () => {
    const product = SAMPLE_PRODUCTS.find((p) => p.slug === 'ash-dining-chair') as Product
    expect(productAvailability(product)).toBe('in_stock')
  })

  it('reports out_of_stock when the only variant of a product is empty', () => {
    const product = SAMPLE_PRODUCTS.find((p) => p.slug === 'bramble-upholstered-armchair') as Product
    const rust = product.variants.find((v) => v.optionIds.some((id) => id.includes('rust')))
    expect(rust).toBeDefined()
    expect(productAvailability(product, rust?.id)).toBe('out_of_stock')
  })
})
