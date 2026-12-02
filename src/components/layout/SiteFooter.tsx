import { Link } from 'react-router'
import { ROOM_CATEGORIES } from '@/constants/enums'
import { NAVIGATION } from '@/constants/navigation'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { appConfig } from '@/config/app.config'
import { Container } from '@/components/ui/Container'
import styles from './SiteFooter.module.css'

/** Social links are placeholders until the real account URLs are set. */
const SOCIAL = [
  {
    label: 'Instagram',
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </>
    ),
  },
  {
    label: 'Facebook',
    path: <path d="M14 8h2.5V4.5H14a3.5 3.5 0 0 0-3.5 3.5V10H8v3.5h2.5V21H14v-7.5h2.5L17 10h-3V8.5c0-.3.2-.5.5-.5Z" fill="currentColor" />,
  },
  {
    label: 'Pinterest',
    path: (
      <>
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M11 8.5c2.6-.4 3.9 1.2 3.6 3.2-.3 1.8-1.7 2.6-2.7 2.3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  },
]

/** Compact footer: brand and tagline, room links and social icons on one row, legal line below. */
export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div className={styles.brandBlock}>
          <p className={styles.brand}>{appConfig.brandName}</p>
          <p className={styles.tagline}>{strings.footerMeta.tagline}</p>
        </div>

        <nav aria-label={strings.footer.shop} className={styles.links}>
          {ROOM_CATEGORIES.map((room) => (
            <Link key={room} to={ROUTES.browse(room)}>
              {NAVIGATION[room].label}
            </Link>
          ))}
        </nav>

        <div className={styles.social}>
          {SOCIAL.map((item) => (
            <a key={item.label} href="#" aria-label={item.label}>
              <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true" focusable="false">
                {item.path}
              </svg>
            </a>
          ))}
        </div>
      </Container>

      <div className={styles.bottom}>
        <Container className={styles.bottomInner}>
          <p>
            © {year} {appConfig.brandName}. {strings.footer.rights}
          </p>
          <p>{strings.common.currencyNote}</p>
        </Container>
      </div>
    </footer>
  )
}
