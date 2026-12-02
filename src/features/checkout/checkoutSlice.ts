import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { DeliveryMethod, PaymentMethod } from '@/constants/enums'
import type { Address } from '@/types/domain'

/** Draft checkout state shared between the address and payment steps. Not persisted. */
export interface CheckoutDraft {
  address: Omit<Address, 'id'>
  delivery: {
    method: DeliveryMethod
    liftAvailable: boolean
    floor: number
    instructions?: string
  }
  paymentMethod?: PaymentMethod
}

interface CheckoutState {
  draft: CheckoutDraft | null
}

const initialState: CheckoutState = { draft: null }

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    setDraft(state, action: PayloadAction<CheckoutDraft>) {
      state.draft = action.payload
    },
    setPaymentMethod(state, action: PayloadAction<PaymentMethod>) {
      if (state.draft) state.draft.paymentMethod = action.payload
    },
    clearDraft(state) {
      state.draft = null
    },
  },
})

export const { setDraft, setPaymentMethod, clearDraft } = checkoutSlice.actions
export const checkoutReducer = checkoutSlice.reducer
