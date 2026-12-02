import type { ReactNode } from 'react'
import styles from './SectionHeader.module.css'

/** Heading block used above every content section: optional eyebrow, title, and action link. */
export function SectionHeader({
  eyebrow,
  title,
  action,
  align = 'start',
}: {
  eyebrow?: string
  title: string
  action?: ReactNode
  align?: 'start' | 'centre'
}) {
  return (
    <header className={styles.header} data-align={align}>
      <div className={styles.text}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </header>
  )
}
