import type { ReactNode } from 'react'
import { ChevronDownIcon } from './icons'
import styles from './Disclosure.module.css'

/** Native details/summary accordion. Works without JavaScript and is keyboard accessible. */
export function Disclosure({
  summary,
  children,
  defaultOpen = false,
}: {
  summary: ReactNode
  children: ReactNode
  defaultOpen?: boolean
}) {
  return (
    <details className={styles.disclosure} open={defaultOpen}>
      <summary className={styles.summary}>
        <span>{summary}</span>
        <ChevronDownIcon className={styles.chevron} />
      </summary>
      <div className={styles.content}>{children}</div>
    </details>
  )
}
