import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { appConfig } from '@/config/app.config'
import type { MinorUnits } from '@/types/domain'

export interface CartLine {
  /** Stable identity: product + colour + size. */
  key: string
  productId: string
  slug: string
  name: string
  image: string
  colourId?: string
  colourLabel?: string
  sizeId?: string
  sizeLabel?: string
  /** Snapshot for display only. The server re-prices at checkout. */
  unitPriceMinor: MinorUnits
  quantity: number
}

export type AddToCartInput = Omit<CartLine, 'key' | 'quantity'> & { quantity?: number }

/** The code is stored, not the discount. The discount is re-quoted whenever the subtotal changes. */
export interface AppliedCoupon {
  code: string
  label: string
}

export interface CartState {
  lines: CartLine[]
  coupon: AppliedCoupon | null
}

const initialState: CartState = { lines: [], coupon: null }

export function buildCartKey(productId: string, colourId?: string, sizeId?: string): string {
  return `${productId}:${colourId ?? '-'}:${sizeId ?? '-'}`
}

const clampQuantity = (quantity: number) =>
  Math.min(Math.max(Math.trunc(quantity), 1), appConfig.cartMaxQuantity)

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<AddToCartInput>) {
      const { quantity = 1, ...line } = action.payload
      const key = buildCartKey(line.productId, line.colourId, line.sizeId)
      const existing = state.lines.find((item) => item.key === key)
      if (existing) {
        existing.quantity = clampQuantity(existing.quantity + quantity)
        return
      }
      state.lines.push({ ...line, key, quantity: clampQuantity(quantity) })
    },
    updateQuantity(state, action: PayloadAction<{ key: string; quantity: number }>) {
      const line = state.lines.find((item) => item.key === action.payload.key)
      if (line) line.quantity = clampQuantity(action.payload.quantity)
    },
    removeItem(state, action: PayloadAction<string>) {
      state.lines = state.lines.filter((item) => item.key !== action.payload)
    },
    applyCoupon(state, action: PayloadAction<AppliedCoupon>) {
      state.coupon = action.payload
    },
    removeCoupon(state) {
      state.coupon = null
    },
    clearCart(state) {
      state.lines = []
      state.coupon = null
    },
  },
})

export const { addItem, updateQuantity, removeItem, applyCoupon, removeCoupon, clearCart } = cartSlice.actions
export const cartReducer = cartSlice.reducer
