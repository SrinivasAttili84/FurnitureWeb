import { env } from './env'

/** Non-secret, build-time application settings. Business rules (shipping fees, stock) come from the API. */
export const appConfig = {
  brandName: env.VITE_APP_NAME,
  locale: 'en-IN',
  currency: 'INR',
  pageSize: 12,
  cartMaxQuantity: 10,
  requestTimeoutMs: 15_000,
  mocksEnabled: env.VITE_USE_MOCKS,
} as const
