import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { selectAppliedCoupon } from './selectors'
import { applyCoupon } from './cartSlice'
import { checkoutApi } from './api'

/**
 * The discount is re-quoted whenever the subtotal changes, because percentage and minimum-spend
 * rules depend on it. The stored code is the only coupon state that persists.
 */
export function useCouponQuote(code: string | undefined, subtotalMinor: number) {
  return useQuery({
    queryKey: queryKeys.checkout.coupon(code ?? '', subtotalMinor),
    queryFn: () => checkoutApi.validateCoupon(code as string, subtotalMinor),
    enabled: Boolean(code) && subtotalMinor > 0,
    placeholderData: keepPreviousData,
    retry: false,
  })
}

/** The applied coupon with its current discount, or an invalid flag when it no longer applies. */
export function useAppliedDiscount(subtotalMinor: number) {
  const coupon = useAppSelector(selectAppliedCoupon)
  const quote = useCouponQuote(coupon?.code, subtotalMinor)
  return {
    coupon,
    discountMinor: quote.data?.discountMinor ?? 0,
    label: quote.data?.label ?? coupon?.label,
    invalid: Boolean(coupon) && quote.isError,
  }
}

export function useApplyCoupon(subtotalMinor: number) {
  const dispatch = useAppDispatch()
  return useMutation({
    mutationKey: ['checkout', 'apply-coupon'],
    mutationFn: (code: string) => checkoutApi.validateCoupon(code, subtotalMinor),
    onSuccess: (quote) => dispatch(applyCoupon({ code: quote.code, label: quote.label })),
  })
}
