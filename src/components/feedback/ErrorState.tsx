import { strings } from '@/constants/strings/en'
import { Button } from '@/components/ui/Button'
import { AlertIcon } from '@/components/ui/icons'
import styles from './feedback.module.css'

interface ErrorStateProps {
  title?: string
  message?: string
  onRetry?: () => void
}

/** Recoverable failure. Offers retry where possible and a route back into the store. */
export function ErrorState({
  title = strings.states.errorTitle,
  message = strings.states.errorBody,
  onRetry,
}: ErrorStateProps) {
  return (
    <section role="alert" className={styles.wrapper}>
      <span className={styles.iconCircle} data-tone="danger" aria-hidden="true">
        <AlertIcon width={28} height={28} />
      </span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.message}>{message}</p>
      <div className={styles.actions}>
        {onRetry && (
          <Button variant="secondary" onClick={onRetry}>
            {strings.common.retry}
          </Button>
        )}
        <Button variant="tertiary" onClick={() => window.location.assign('/')}>
          {strings.errors.goHome}
        </Button>
      </div>
    </section>
  )
}
