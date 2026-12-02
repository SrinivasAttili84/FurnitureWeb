import type { ReactNode } from 'react'
import { SofaIcon } from '@/components/ui/icons'
import styles from './feedback.module.css'

interface EmptyStateProps {
  title: string
  message?: string
  icon?: ReactNode
  action?: ReactNode
}

/** No data yet, or no matches. Calm and instructive: says what happened and what to do next. */
export function EmptyState({ title, message, icon, action }: EmptyStateProps) {
  return (
    <section className={styles.wrapper} aria-labelledby="empty-title">
      <span className={styles.iconCircle} aria-hidden="true">
        {icon ?? <SofaIcon width={28} height={28} />}
      </span>
      <h2 id="empty-title" className={styles.title}>
        {title}
      </h2>
      {message && <p className={styles.message}>{message}</p>}
      {action && <div className={styles.actions}>{action}</div>}
    </section>
  )
}
