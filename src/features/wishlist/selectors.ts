import type { RootState } from '@/app/store'

export const selectWishlistItems = (state: RootState) => state.wishlist.items

export const selectIsWishlisted = (productId: string) => (state: RootState) =>
  state.wishlist.items.some((item) => item.id === productId)
