import { describe, expect, it } from 'vitest'
import { sanitiseCartState, sanitiseWishlistState } from './persistence'

const validLine = {
  key: 'p-haven:oatmeal:3-seater',
  productId: 'p-haven',
  slug: 'haven-3-seater-sofa',
  name: 'Haven 3-Seater Sofa',
  image: '/images/products/haven-front.svg',
  colourId: 'oatmeal',
  sizeId: '3-seater',
  unitPriceMinor: 3_990_000,
  quantity: 1,
}

describe('sanitiseCartState', () => {
  it('returns an empty cart for anything that is not the expected shape', () => {
    expect(sanitiseCartState(null)).toEqual({ lines: [], coupon: null })
    expect(sanitiseCartState('garbage')).toEqual({ lines: [], coupon: null })
  })

  it('keeps valid lines and drops invalid ones', () => {
    const result = sanitiseCartState({ lines: [validLine, { ...validLine, quantity: 0 }, { foo: 1 }], coupon: null })
    expect(result.lines).toHaveLength(1)
  })

  it('drops lines whose key does not match their parts', () => {
    const result = sanitiseCartState({ lines: [{ ...validLine, key: 'tampered' }], coupon: null })
    expect(result.lines).toHaveLength(0)
  })

  it('rejects unsafe image URLs', () => {
    const result = sanitiseCartState({ lines: [{ ...validLine, image: 'javascript:alert(1)' }], coupon: null })
    expect(result.lines).toHaveLength(0)
  })

  it('removes duplicate lines and invalid coupon codes', () => {
    const result = sanitiseCartState({
      lines: [validLine, validLine],
      coupon: { code: '<script>', label: 'x' },
    })
    expect(result.lines).toHaveLength(1)
    expect(result.coupon).toBeNull()
  })
})

describe('sanitiseWishlistState', () => {
  it('defaults hasOptions to false for older entries', () => {
    const result = sanitiseWishlistState({
      items: [{ id: 'p-haven', slug: 'haven', name: 'Haven', priceMinor: 100, image: '/a.svg', inStock: true }],
    })
    expect(result.items[0].hasOptions).toBe(false)
  })
})
