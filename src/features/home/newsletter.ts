import { useMutation } from '@tanstack/react-query'
import { apiClient } from '@/services/http/axiosClient'
import { endpoints } from '@/services/api/endpoints'

export function useSubscribe() {
  return useMutation({
    mutationKey: ['newsletter', 'subscribe'],
    mutationFn: (email: string) =>
      apiClient.post<{ subscribed: boolean }>(endpoints.newsletter.subscribe, { email }).then((r) => r.data),
  })
}
