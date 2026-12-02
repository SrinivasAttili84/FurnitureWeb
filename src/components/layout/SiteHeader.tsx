import { Link } from 'react-router'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { selectCartCount } from '@/features/cart/selectors'
import { selectWishlistItems } from '@/features/wishlist/selectors'
import { setMobileMenuOpen } from '@/store/slices/uiSlice'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { appConfig } from '@/config/app.config'
import { BagIcon, HeartIcon, MenuIcon, UserIcon } from '@/components/ui/icons'
import { Container } from '@/components/ui/Container'
import { MainNav } from './MainNav'
import { MobileNav } from './MobileNav'
import { SearchBar } from './SearchBar'
import styles from './SiteHeader.module.css'

export function SiteHeader() {
  const dispatch = useAppDispatch()
  const cartCount = useAppSelector(selectCartCount)
  const wishlistCount = useAppSelector((state) => selectWishlistItems(state).length)
  const authStatus = useAppSelector((state) => state.auth.status)
  const menuOpen = useAppSelector((state) => state.ui.mobileMenuOpen)
  const accountPath = authStatus === 'authenticated' ? ROUTES.account.root : ROUTES.login

  return (
    <header className={styles.header}>
      <div className={styles.utility}>
        <Container className={styles.utilityInner}>
          <p>{strings.nav.utility}</p>
          <Link to={accountPath} className={styles.utilityLink}>
            {authStatus === 'authenticated' ? strings.account.overview : strings.auth.signIn}
          </Link>
        </Container>
      </div>

      <div className={styles.main}>
        <Container className={styles.mainInner}>
          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            onClick={() => dispatch(setMobileMenuOpen(true))}
          >
            <MenuIcon />
            <span className="visually-hidden">{strings.header.menu}</span>
          </button>

          <Link to={ROUTES.home} className={styles.brand} aria-label={appConfig.brandName}>
            {appConfig.brandName}
          </Link>

          <div className={styles.search}>
            <SearchBar />
          </div>

          <div className={styles.actions}>
            <Link to={accountPath} className={styles.iconLink} aria-label={strings.header.account}>
              <UserIcon />
            </Link>
            <Link to={ROUTES.wishlist} className={styles.iconLink} aria-label={strings.header.wishlist}>
              <HeartIcon />
              {wishlistCount > 0 && <span className={styles.badge}>{wishlistCount}</span>}
            </Link>
            <Link to={ROUTES.cart} className={styles.iconLink} aria-label={strings.header.cart}>
              <BagIcon />
              {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
            </Link>
          </div>
        </Container>
      </div>

      <MainNav />
      <MobileNav />
    </header>
  )
}
