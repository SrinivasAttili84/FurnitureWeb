import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import type { CheckoutPayload } from '@/types/domain'
import { ordersApi } from './api'

export function useOrders() {
  return useQuery({
    queryKey: queryKeys.orders.list(),
    queryFn: ordersApi.list,
  })
}

export function useOrder(orderId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.orders.detail(orderId ?? ''),
    queryFn: () => ordersApi.detail(orderId as string),
    enabled: Boolean(orderId),
  })
}

/** Creates a pending order. It is not paid until the payment is confirmed. */
export function useCreateOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['orders', 'create'],
    mutationFn: (payload: CheckoutPayload) => ordersApi.create(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.orders.all }),
  })
}

export function useConfirmPayment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['orders', 'confirm-payment'],
    mutationFn: ({ orderId, paymentReference }: { orderId: string; paymentReference: string }) =>
      ordersApi.confirmPayment(orderId, paymentReference),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.orders.all }),
  })
}
