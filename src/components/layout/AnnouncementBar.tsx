import { useState } from 'react'
import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { CloseIcon } from '@/components/ui/icons'
import styles from './AnnouncementBar.module.css'

/** Promotional strip above the header. Dismissible for the current visit only. */
export function AnnouncementBar() {
  const [open, setOpen] = useState(true)
  if (!open) return null

  return (
    <div className={styles.bar} role="region" aria-label={strings.announcement.text}>
      <p className={styles.text}>
        <span>{strings.announcement.text}</span>
        <Link to={ROUTES.shop} className={styles.link}>
          {strings.announcement.cta}
        </Link>
      </p>
      <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label={strings.announcement.dismiss}>
        <CloseIcon width={16} height={16} />
      </button>
    </div>
  )
}
