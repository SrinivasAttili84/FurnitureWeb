import { setupWorker } from 'msw/browser'
import { logger } from '@/services/logger'
import { handlers } from './handlers'

export const worker = setupWorker(...handlers)

/**
 * Starts the service worker. Requires public/mockServiceWorker.js, created once with
 * `npm run msw:init`. If it is missing the app still renders and calls go to the network.
 */
export async function startMockServiceWorker(): Promise<void> {
  try {
    await worker.start({
      onUnhandledRequest: 'bypass',
      serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
    })
  } catch (error) {
    logger.warn('MSW did not start. Run "npm run msw:init" once. Requests will hit the network.', {
      error: String(error),
    })
  }
}
