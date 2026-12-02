/**
 * Application logger. Console-backed for now; swap the implementation for Sentry, Datadog
 * or similar without touching call sites.
 */
export interface Logger {
  debug(message: string, context?: Record<string, unknown>): void
  info(message: string, context?: Record<string, unknown>): void
  warn(message: string, context?: Record<string, unknown>): void
  error(message: string, context?: Record<string, unknown>): void
}

const consoleLogger: Logger = {
  debug: (message, context) => {
    if (import.meta.env.DEV) console.debug(`[debug] ${message}`, context ?? '')
  },
  info: (message, context) => console.info(`[info] ${message}`, context ?? ''),
  warn: (message, context) => console.warn(`[warn] ${message}`, context ?? ''),
  error: (message, context) => console.error(`[error] ${message}`, context ?? ''),
}

export const logger: Logger = consoleLogger
