import { Link } from 'react-router'
import { cn } from '@/lib/cn'
import styles from './FilterChips.module.css'

export interface FilterChip {
  id: string
  label: string
  to: string
  active: boolean
}

/** Pill links for narrowing a listing. Each chip is a real link, so filters are shareable and back-button safe. */
export function FilterChips({ label, chips }: { label: string; chips: FilterChip[] }) {
  if (chips.length === 0) return null
  return (
    <nav aria-label={label} className={styles.nav}>
      <ul className={styles.list} role="list">
        {chips.map((chip) => (
          <li key={chip.id}>
            <Link
              to={chip.to}
              className={cn(styles.chip, chip.active && styles.active)}
              aria-current={chip.active ? 'page' : undefined}
            >
              {chip.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
