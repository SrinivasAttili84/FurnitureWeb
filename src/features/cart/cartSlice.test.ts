import { describe, expect, it } from 'vitest'
import { appConfig } from '@/config/app.config'
import { addItem, cartReducer, removeItem, updateQuantity } from './cartSlice'

const input = {
  productId: 'p-haven',
  slug: 'haven-3-seater-sofa',
  name: 'Haven 3-Seater Sofa',
  image: '/x.svg',
  colourId: 'oatmeal',
  sizeId: '3-seater',
  unitPriceMinor: 3_990_000,
}

describe('cartSlice', () => {
  it('merges identical product, colour and size into one line', () => {
    let state = cartReducer(undefined, addItem(input))
    state = cartReducer(state, addItem(input))
    expect(state.lines).toHaveLength(1)
    expect(state.lines[0].quantity).toBe(2)
  })

  it('keeps different colours as separate lines', () => {
    let state = cartReducer(undefined, addItem(input))
    state = cartReducer(state, addItem({ ...input, colourId: 'espresso' }))
    expect(state.lines).toHaveLength(2)
  })

  it('clamps quantity to the configured maximum and minimum', () => {
    let state = cartReducer(undefined, addItem({ ...input, quantity: 999 }))
    expect(state.lines[0].quantity).toBe(appConfig.cartMaxQuantity)
    state = cartReducer(state, updateQuantity({ key: state.lines[0].key, quantity: 0 }))
    expect(state.lines[0].quantity).toBe(1)
  })

  it('removes a line by key', () => {
    let state = cartReducer(undefined, addItem(input))
    state = cartReducer(state, removeItem(state.lines[0].key))
    expect(state.lines).toHaveLength(0)
  })
})
