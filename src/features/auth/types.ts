import type { User } from '@/types/domain'

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  name: string
  email: string
  phone: string
  password: string
}

export interface AuthResponse {
  user: User
  accessToken: string
}
