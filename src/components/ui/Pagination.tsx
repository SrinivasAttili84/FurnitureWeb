import { strings } from '@/constants/strings/en'
import { Button } from './Button'
import styles from './Pagination.module.css'

interface PaginationProps {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
}

/** Previous and next controls. Renders nothing when everything fits on one page. */
export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  if (pageCount <= 1) return null

  return (
    <nav aria-label={strings.catalogue.pagination} className={styles.nav}>
      <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        {strings.catalogue.previous}
      </Button>
      <span className={styles.status} aria-live="polite">
        {strings.catalogue.pageOf(page, pageCount)}
      </span>
      <Button variant="secondary" size="sm" disabled={page >= pageCount} onClick={() => onPageChange(page + 1)}>
        {strings.catalogue.next}
      </Button>
    </nav>
  )
}
