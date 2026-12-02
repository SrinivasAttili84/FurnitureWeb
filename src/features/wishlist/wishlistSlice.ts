import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { ProductSummary } from '@/types/domain'

interface WishlistState {
  items: ProductSummary[]
}

const initialState: WishlistState = { items: [] }

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleItem(state, action: PayloadAction<ProductSummary>) {
      const index = state.items.findIndex((item) => item.id === action.payload.id)
      if (index >= 0) state.items.splice(index, 1)
      else state.items.push(action.payload)
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    clearWishlist(state) {
      state.items = []
    },
  },
})

export const { toggleItem, removeItem, clearWishlist } = wishlistSlice.actions
export const wishlistReducer = wishlistSlice.reducer
