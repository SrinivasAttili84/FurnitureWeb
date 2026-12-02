import { ErrorState } from '@/components/feedback/ErrorState'
import { strings } from '@/constants/strings/en'

export function NotFoundPage() {
  return <ErrorState title={strings.errors.notFoundTitle} message={strings.errors.notFoundBody} />
}
