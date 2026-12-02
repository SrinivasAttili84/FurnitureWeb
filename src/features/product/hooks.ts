import { useMutation } from '@tanstack/react-query'
import { deliveryApi, type DeliveryCheckInput } from './api'

export function usePinCodeCheck() {
  return useMutation({
    mutationKey: ['delivery', 'pin-check'],
    mutationFn: (input: DeliveryCheckInput) => deliveryApi.checkPinCode(input),
  })
}
