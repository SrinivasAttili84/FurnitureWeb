import { apiClient } from '@/services/http/axiosClient'
import { endpoints } from '@/services/api/endpoints'
import type { DeliveryMethod } from '@/constants/enums'
import type { MinorUnits, PinCodeCheck } from '@/types/domain'

export interface DeliveryCheckInput {
  pinCode: string
  subtotalMinor?: MinorUnits
  method?: DeliveryMethod
}

export const deliveryApi = {
  checkPinCode: ({ pinCode, subtotalMinor, method }: DeliveryCheckInput) =>
    apiClient
      .get<PinCodeCheck>(endpoints.delivery.pinCheck(pinCode), { params: { subtotalMinor, method } })
      .then((r) => r.data),
}
