import { apiClient } from '@/services/http/axiosClient'
import { endpoints } from '@/services/api/endpoints'
import type { Address, AddressInput } from '@/types/domain'

/** Saved addresses belong to the account and are stored on the server, never in the browser. */
export const addressBookApi = {
  list: () => apiClient.get<Address[]>(endpoints.account.addresses.list).then((r) => r.data),
  create: (input: AddressInput) =>
    apiClient.post<Address>(endpoints.account.addresses.create, input).then((r) => r.data),
  remove: (addressId: string) => apiClient.delete(endpoints.account.addresses.remove(addressId)).then(() => undefined),
}
