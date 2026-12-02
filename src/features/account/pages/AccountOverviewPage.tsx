import { Link, useNavigate } from 'react-router'
import { useAppSelector } from '@/app/hooks'
import { signOut } from '@/features/auth/session'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import styles from './AccountOverviewPage.module.css'

export function AccountOverviewPage() {
  const navigate = useNavigate()
  const user = useAppSelector((state) => state.auth.user)

  async function handleSignOut() {
    await signOut()
    navigate(ROUTES.home, { replace: true })
  }

  return (
    <Container>
      <header className={styles.header}>
        <h1>{strings.account.overview}</h1>
        <p className={styles.welcome}>{strings.account.welcome(user?.name ?? '')}</p>
      </header>

      <ul className={styles.cards} role="list">
        <li>
          <Link to={ROUTES.account.addresses} className={styles.card}>
            <span className={styles.cardTitle}>{strings.shop.account.addressesTitle}</span>
            <span className={styles.cardBody}>{strings.shop.account.addressesIntro}</span>
          </Link>
        </li>
        <li>
          <Link to={ROUTES.account.orders} className={styles.card}>
            <span className={styles.cardTitle}>{strings.account.orders}</span>
            <span className={styles.cardBody}>{strings.account.viewOrders} →</span>
          </Link>
        </li>
        <li>
          <Link to={ROUTES.wishlist} className={styles.card}>
            <span className={styles.cardTitle}>{strings.header.wishlist}</span>
            <span className={styles.cardBody}>{strings.common.viewAll} →</span>
          </Link>
        </li>
      </ul>

      <div className={styles.signOut}>
        <Button variant="secondary" onClick={() => void handleSignOut()}>
          {strings.account.signOut}
        </Button>
      </div>
    </Container>
  )
}
