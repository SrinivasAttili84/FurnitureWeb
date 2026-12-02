import { Skeleton } from '@/components/ui/Skeleton'
import { strings } from '@/constants/strings/en'
import styles from './ProductGrid.module.css'

/** Loading placeholder with the same grid geometry as ProductGrid, so the layout does not jump. */
export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <ul className={styles.grid} role="list" aria-busy="true" aria-label={strings.states.loadingProducts}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className={styles.skeletonItem}>
          <Skeleton className={styles.skeletonMedia} />
          <Skeleton height="12px" width="40%" />
          <Skeleton height="18px" width="75%" />
          <Skeleton height="14px" width="30%" />
        </li>
      ))}
    </ul>
  )
}
