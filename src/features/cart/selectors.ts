import type { RootState } from '@/app/store'

export const selectCartLines = (state: RootState) => state.cart.lines

export const selectCartCount = (state: RootState) =>
  state.cart.lines.reduce((sum, line) => sum + line.quantity, 0)

export const selectCartSubtotalMinor = (state: RootState) =>
  state.cart.lines.reduce((sum, line) => sum + line.unitPriceMinor * line.quantity, 0)

export const selectAppliedCoupon = (state: RootState) => state.cart.coupon
