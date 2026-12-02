import { isRouteErrorResponse, useRouteError } from 'react-router'
import { ErrorState } from '@/components/feedback/ErrorState'
import { strings } from '@/constants/strings/en'
import { logger } from '@/services/logger'

/** Route-level error element. Shows a 404 for missing routes and a generic error otherwise. */
export function RouteErrorPage() {
  const error = useRouteError()

  if (isRouteErrorResponse(error) && error.status === 404) {
    return <ErrorState title={strings.errors.notFoundTitle} message={strings.errors.notFoundBody} />
  }

  logger.error('Route error', { error: error instanceof Error ? error.message : String(error) })
  return <ErrorState />
}
