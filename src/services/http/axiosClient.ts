import axios, { AxiosError, type AxiosRequestConfig } from 'axios'
import { appConfig } from '@/config/app.config'
import { env } from '@/config/env'
import { strings } from '@/constants/strings/en'
import { logger } from '@/services/logger'
import { ApiError } from './ApiError'

interface AuthHandlers {
  getAccessToken: () => string | null
  /** Returns a fresh access token, or null if the session cannot be restored. */
  refreshAccessToken: () => Promise<string | null>
  onSessionExpired: () => void
}

/**
 * Auth hooks are injected at bootstrap so this module never imports the Redux store,
 * which avoids a circular dependency (store -> slices -> services -> store).
 */
let authHandlers: AuthHandlers | null = null

export function configureHttpAuth(handlers: AuthHandlers): void {
  authHandlers = handlers
}

export const apiClient = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  timeout: appConfig.requestTimeoutMs,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  withCredentials: true,
})

apiClient.interceptors.request.use((config) => {
  const token = authHandlers?.getAccessToken()
  if (token) config.headers.set('Authorization', `Bearer ${token}`)
  return config
})

type RetriableConfig = AxiosRequestConfig & { _retry?: boolean }

let refreshInFlight: Promise<string | null> | null = null

/** Ensures concurrent 401s trigger only one refresh request. */
function refreshOnce(): Promise<string | null> {
  if (!authHandlers) return Promise.resolve(null)
  if (refreshInFlight) return refreshInFlight

  const request = authHandlers.refreshAccessToken().finally(() => {
    refreshInFlight = null
  })
  refreshInFlight = request
  return request
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetriableConfig | undefined
    const isAuthEndpoint = original?.url?.includes('/auth/') ?? false

    if (error.response?.status === 401 && original && !original._retry && !isAuthEndpoint) {
      original._retry = true
      const token = await refreshOnce()
      if (token) {
        // The request interceptor attaches the refreshed token on this retry.
        return apiClient(original)
      }
      authHandlers?.onSessionExpired()
    }

    throw normalizeError(error)
  },
)

function normalizeError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? 0
    const data = error.response?.data as { code?: string; message?: string } | undefined
    const apiError = new ApiError({
      status,
      code: data?.code ?? (status === 0 ? 'NETWORK_ERROR' : 'HTTP_ERROR'),
      message:
        data?.message ?? (status === 0 ? strings.errors.network : strings.errors.generic),
      details: error.response?.data,
    })
    if (status >= 500 || status === 0) {
      logger.error('API request failed', { url: error.config?.url, status, code: apiError.code })
    }
    return apiError
  }

  logger.error('Unexpected client error', { error: String(error) })
  return new ApiError({ status: 0, code: 'UNKNOWN', message: strings.errors.generic })
}
