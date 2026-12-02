import { apiClient } from '@/services/http/axiosClient'
import { endpoints } from '@/services/api/endpoints'
import type { CheckoutPayload, Order } from '@/types/domain'

export const ordersApi = {
  list: () => apiClient.get<Order[]>(endpoints.orders.list).then((r) => r.data),
  detail: (orderId: string) =>
    apiClient.get<Order>(endpoints.orders.detail(orderId)).then((r) => r.data),
  create: (payload: CheckoutPayload) =>
    apiClient.post<Order>(endpoints.orders.create, payload).then((r) => r.data),
  confirmPayment: (orderId: string, paymentReference: string) =>
    apiClient
      .post<Order>(endpoints.orders.confirmPayment(orderId), { paymentReference })
      .then((r) => r.data),
}
