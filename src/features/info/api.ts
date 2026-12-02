import { useMutation } from '@tanstack/react-query'
import { apiClient } from '@/services/http/axiosClient'
import { endpoints } from '@/services/api/endpoints'
import type { ContactValues } from './schemas'

export function useSubmitContact() {
  return useMutation({
    mutationKey: ['contact', 'submit'],
    mutationFn: (values: ContactValues) =>
      apiClient.post<{ reference: string }>(endpoints.contact.submit, values).then((r) => r.data),
  })
}
