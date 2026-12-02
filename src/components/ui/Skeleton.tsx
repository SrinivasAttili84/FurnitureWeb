import { cn } from '@/lib/cn'
import styles from './Skeleton.module.css'

/** Static placeholder block for loading states. No shimmer: calm by design. */
export function Skeleton({ className, width, height }: { className?: string; width?: string; height?: string }) {
  return <span aria-hidden="true" className={cn(styles.skeleton, className)} style={{ width, height }} />
}
