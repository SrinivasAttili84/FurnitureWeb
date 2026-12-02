import { useMutation } from '@tanstack/react-query'
import { useAppDispatch } from '@/app/hooks'
import { authApi } from './api'
import { sessionEstablished } from './authSlice'
import type { LoginRequest, RegisterRequest } from './types'

export function useLogin() {
  const dispatch = useAppDispatch()
  return useMutation({
    mutationKey: ['auth', 'login'],
    mutationFn: (body: LoginRequest) => authApi.login(body),
    onSuccess: (response) => dispatch(sessionEstablished(response)),
  })
}

export function useRegister() {
  const dispatch = useAppDispatch()
  return useMutation({
    mutationKey: ['auth', 'register'],
    mutationFn: (body: RegisterRequest) => authApi.register(body),
    onSuccess: (response) => dispatch(sessionEstablished(response)),
  })
}
