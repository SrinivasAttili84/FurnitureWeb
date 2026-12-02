import { cn } from '@/lib/cn'
import { strings } from '@/constants/strings/en'
import styles from './Spinner.module.css'

export function Spinner({ size = 'md', className }: { size?: 'sm' | 'md'; className?: string }) {
  return (
    <span role="status" className={cn(styles.spinner, styles[size], className)}>
      <span className="visually-hidden">{strings.common.loading}</span>
    </span>
  )
}
