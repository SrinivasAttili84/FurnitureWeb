import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import styles from './Badge.module.css'

/**
 * neutral  Sand tag, for categories and attributes.
 * brand    Forest text on soft green, for "New" and positive status.
 * accent   Walnut, for highlights such as "Bestseller".
 * success  Positive stock or delivery status.
 * warning  Low stock, pending actions.
 * danger   Errors, out of stock.
 */
export type BadgeTone = 'neutral' | 'brand' | 'accent' | 'success' | 'warning' | 'danger'

export function Badge({ tone = 'neutral', className, children }: { tone?: BadgeTone; className?: string; children: ReactNode }) {
  return <span className={cn(styles.badge, styles[tone], className)}>{children}</span>
}
