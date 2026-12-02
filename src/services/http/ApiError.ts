export interface ApiErrorInit {
  status: number
  code: string
  message: string
  details?: unknown
}

/** Normalised error thrown by every API call. Components never see raw Axios errors. */
export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly details?: unknown

  constructor({ status, code, message, details }: ApiErrorInit) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.details = details
  }

  get isNetworkError(): boolean {
    return this.code === 'NETWORK_ERROR'
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}
