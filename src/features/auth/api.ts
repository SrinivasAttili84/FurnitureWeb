import { apiClient } from '@/services/http/axiosClient'
import { endpoints } from '@/services/api/endpoints'
import type { User } from '@/types/domain'
import type { AuthResponse, LoginRequest, RegisterRequest } from './types'

export const authApi = {
  login: (body: LoginRequest) =>
    apiClient.post<AuthResponse>(endpoints.auth.login, body).then((r) => r.data),
  register: (body: RegisterRequest) =>
    apiClient.post<AuthResponse>(endpoints.auth.register, body).then((r) => r.data),
  refresh: () => apiClient.post<AuthResponse>(endpoints.auth.refresh).then((r) => r.data),
  me: () => apiClient.get<User>(endpoints.auth.me).then((r) => r.data),
  logout: () => apiClient.post(endpoints.auth.logout).then(() => undefined),
}
