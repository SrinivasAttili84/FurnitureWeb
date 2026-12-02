import { forwardRef, useId, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'
import styles from './Field.module.css'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, id, className, ...rest },
  ref,
) {
  const generatedId = useId()
  const textareaId = id ?? generatedId

  return (
    <div className={cn(styles.field, className)}>
      <label htmlFor={textareaId} className={styles.label}>
        {label}
      </label>
      <textarea
        ref={ref}
        id={textareaId}
        rows={3}
        className={cn(styles.input, error && styles.invalid)}
        aria-invalid={Boolean(error) || undefined}
        {...rest}
      />
      {error && <p className={cn(styles.message, styles.errorText)}>{error}</p>}
    </div>
  )
})
