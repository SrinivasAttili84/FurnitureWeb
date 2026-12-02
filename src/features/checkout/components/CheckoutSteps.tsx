import { cn } from '@/lib/cn'
import styles from './CheckoutSteps.module.css'

const STEPS = ['Cart', 'Delivery', 'Payment', 'Confirmation'] as const

/** Progress indicator. `current` is zero-based: 0 = Cart ... 3 = Confirmation. */
export function CheckoutSteps({ current }: { current: 0 | 1 | 2 | 3 }) {
  return (
    <ol className={styles.steps} aria-label="Checkout progress">
      {STEPS.map((label, index) => (
        <li
          key={label}
          className={cn(styles.step, index < current && styles.done, index === current && styles.active)}
          aria-current={index === current ? 'step' : undefined}
        >
          <span className={styles.dot}>{index < current ? '✓' : index + 1}</span>
          <span className={styles.label}>{label}</span>
        </li>
      ))}
    </ol>
  )
}
