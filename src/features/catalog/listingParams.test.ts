import { describe, expect, it } from 'vitest'
import { countActiveFilters, parseListingState, toggleValue } from './listingParams'

describe('parseListingState', () => {
  it('uses defaults when nothing is in the URL', () => {
    const state = parseListingState(new URLSearchParams())
    expect(state).toMatchObject({ sort: 'featured', view: 'grid', page: 1, inStockOnly: false, materials: [] })
  })

  it('ignores unknown sort, view and price values', () => {
    const state = parseListingState(new URLSearchParams('sort=random&view=table&price=free'))
    expect(state.sort).toBe('featured')
    expect(state.view).toBe('grid')
    expect(state.priceId).toBeUndefined()
  })

  it('parses multi-value material and colour filters without duplicates', () => {
    const state = parseListingState(new URLSearchParams('material=wood,metal,wood,plastic&colour=warm,green'))
    expect(state.materials).toEqual(['wood', 'metal'])
    expect(state.colourFamilies).toEqual(['warm', 'green'])
  })

  it('rejects a page number that is not a positive integer', () => {
    expect(parseListingState(new URLSearchParams('page=0')).page).toBe(1)
    expect(parseListingState(new URLSearchParams('page=2.5')).page).toBe(1)
    expect(parseListingState(new URLSearchParams('page=3')).page).toBe(3)
  })

  it('accepts popularity sort', () => {
    expect(parseListingState(new URLSearchParams('sort=popular')).sort).toBe('popular')
  })
})

describe('countActiveFilters', () => {
  it('counts each narrowing filter but not sort or view', () => {
    const state = parseListingState(new URLSearchParams('sort=popular&view=list&material=wood&colour=warm&stock=1'))
    expect(countActiveFilters(state)).toBe(3)
  })
})

describe('toggleValue', () => {
  it('adds a missing value and removes an existing one', () => {
    expect(toggleValue(['wood'], 'metal')).toEqual(['wood', 'metal'])
    expect(toggleValue(['wood', 'metal'], 'wood')).toEqual(['metal'])
  })
})
