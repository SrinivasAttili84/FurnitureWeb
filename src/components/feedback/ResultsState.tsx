import type { ReactNode } from 'react'
import { ErrorState } from './ErrorState'
import { EmptyState } from './EmptyState'
import { Spinner } from '@/components/ui/Spinner'
import styles from './feedback.module.css'

interface ResultsStateProps {
  isPending: boolean
  isError: boolean
  isEmpty: boolean
  emptyTitle: string
  emptyMessage?: string
  emptyIcon?: ReactNode
  onRetry: () => void
  /** Shown while loading. Use a skeleton that matches the final layout. Defaults to a spinner. */
  loading?: ReactNode
  children: ReactNode
}

/** Renders loading, error, empty, or content for any query result, in that order of precedence. */
export function ResultsState({
  isPending,
  isError,
  isEmpty,
  emptyTitle,
  emptyMessage,
  emptyIcon,
  onRetry,
  loading,
  children,
}: ResultsStateProps) {
  if (isPending) {
    return loading ?? (
      <div className={styles.loading}>
        <Spinner />
      </div>
    )
  }
  if (isError) return <ErrorState onRetry={onRetry} />
  if (isEmpty) return <EmptyState title={emptyTitle} message={emptyMessage} icon={emptyIcon} />
  return <>{children}</>
}
