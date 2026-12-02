import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import styles from './RadioCard.module.css'

export interface RadioCardProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  title: string
  description?: ReactNode
  icon?: ReactNode
}

/** Selectable option card used for payment and delivery choices. Works with React Hook Form register(). */
export const RadioCard = forwardRef<HTMLInputElement, RadioCardProps>(function RadioCard(
  { title, description, icon, className, ...rest },
  ref,
) {
  return (
    <label className={cn(styles.card, className)}>
      <input ref={ref} type="radio" className={styles.input} {...rest} />
      <span className={styles.indicator} aria-hidden="true" />
      {icon && <span className={styles.icon}>{icon}</span>}
      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        {description && <span className={styles.description}>{description}</span>}
      </span>
    </label>
  )
})
