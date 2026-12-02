import type { ReactNode } from 'react'
import { Breadcrumb, type Crumb } from './Breadcrumb'
import styles from './PageHeader.module.css'

interface PageHeaderProps {
  title: string
  eyebrow?: string
  description?: string
  breadcrumb?: Crumb[]
  /** Optional content placed under the title, such as filters or actions. */
  children?: ReactNode
}

/** Title block shared by listing, information and account pages. */
export function PageHeader({ title, eyebrow, description, breadcrumb, children }: PageHeaderProps) {
  return (
    <header className={styles.header}>
      {breadcrumb && <Breadcrumb items={breadcrumb} />}
      <div className={styles.body}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className={styles.title}>{title}</h1>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {children}
    </header>
  )
}
