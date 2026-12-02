import { describe, expect, it } from 'vitest'
import { colourFamilyFor, compareAtPriceFor, materialFamiliesFor, stockStatusFor } from './catalogFacets'

describe('materialFamiliesFor', () => {
  it('maps solid species to wood', () => {
    expect(materialFamiliesFor(['Solid oak'])).toEqual(['wood'])
  })

  it('maps veneer and MDF to engineered, not wood', () => {
    expect(materialFamiliesFor(['Walnut veneer'])).toEqual(['engineered'])
    expect(materialFamiliesFor(['Lacquered MDF'])).toEqual(['engineered'])
  })

  it('collects several families from one product', () => {
    expect(materialFamiliesFor(['Solid oak', 'Bouclé', 'Steel'])).toEqual(['fabric', 'metal', 'wood'])
  })
})

describe('colourFamilyFor', () => {
  it('classifies the shop palette', () => {
    expect(colourFamilyFor('#d8c7ae')).toBe('neutral')
    expect(colourFamilyFor('#b0703a')).toBe('warm')
    expect(colourFamilyFor('#6b6b3a')).toBe('green')
    expect(colourFamilyFor('#9aa58a')).toBe('green')
    expect(colourFamilyFor('#4a2c22')).toBe('deep')
  })
})

describe('stockStatusFor', () => {
  it('reports out of stock without a count', () => {
    expect(stockStatusFor(false, 'x')).toEqual({ status: 'out_of_stock' })
  })
})

describe('compareAtPriceFor', () => {
  it('always returns a price above the sale price, or nothing', () => {
    for (const seed of ['a', 'b', 'c', 'd', 'e', 'f', 'g']) {
      const compareAt = compareAtPriceFor(1_000_000, seed)
      if (compareAt !== undefined) expect(compareAt).toBeGreaterThan(1_000_000)
    }
  })
})
