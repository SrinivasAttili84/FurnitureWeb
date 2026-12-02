import { apiClient } from '@/services/http/axiosClient'
import { endpoints } from '@/services/api/endpoints'
import type { CouponQuote, MinorUnits } from '@/types/domain'

export const checkoutApi = {
  /** Server validates the code against the subtotal and returns the discount it would give. */
  validateCoupon: (code: string, subtotalMinor: MinorUnits) =>
    apiClient.post<CouponQuote>(endpoints.checkout.couponValidate, { code, subtotalMinor }).then((r) => r.data),
}
