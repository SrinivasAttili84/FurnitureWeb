import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import type { AddressInput } from '@/types/domain'
import { addressBookApi } from './api'

export function useAddresses() {
  return useQuery({
    queryKey: queryKeys.account.addresses,
    queryFn: addressBookApi.list,
  })
}

export function useAddAddress() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: AddressInput) => addressBookApi.create(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.account.addresses }),
  })
}

export function useRemoveAddress() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (addressId: string) => addressBookApi.remove(addressId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.account.addresses }),
  })
}
