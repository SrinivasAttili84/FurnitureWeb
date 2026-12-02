import { store } from '@/app/store'
import { logger } from '@/services/logger'
import { authApi } from './api'
import { sessionCleared, sessionEstablished } from './authSlice'

let restoreInFlight: Promise<string | null> | null = null

/**
 * Restores the session via the refresh endpoint (httpOnly cookie). Single-flight so
 * StrictMode double-mounts and concurrent 401s share one request.
 */
export function restoreSession(): Promise<string | null> {
  if (restoreInFlight) return restoreInFlight

  const request = authApi
    .refresh()
    .then((response) => {
      store.dispatch(sessionEstablished(response))
      return response.accessToken
    })
    .catch(() => {
      store.dispatch(sessionCleared())
      return null
    })
    .finally(() => {
      restoreInFlight = null
    })

  restoreInFlight = request
  return request
}

export async function signOut(): Promise<void> {
  try {
    await authApi.logout()
  } catch (error) {
    logger.warn('Logout request failed; clearing local session anyway', { error: String(error) })
  } finally {
    store.dispatch(sessionCleared())
  }
}
