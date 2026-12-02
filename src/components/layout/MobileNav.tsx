import { Link } from 'react-router'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { setMobileMenuOpen } from '@/store/slices/uiSlice'
import { NAVIGATION, PRODUCT_TYPE_LABELS } from '@/constants/navigation'
import { ROOM_CATEGORIES } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { Disclosure } from '@/components/ui/Disclosure'
import { Modal } from '@/components/ui/Modal'
import styles from './MobileNav.module.css'

/** Navigation drawer for tablet and mobile. Rooms expand to show product types. */
export function MobileNav() {
  const dispatch = useAppDispatch()
  const open = useAppSelector((state) => state.ui.mobileMenuOpen)
  const authStatus = useAppSelector((state) => state.auth.status)
  const close = () => dispatch(setMobileMenuOpen(false))
  const accountPath = authStatus === 'authenticated' ? ROUTES.account.root : ROUTES.login

  return (
    <Modal open={open} onClose={close} title={strings.nav.mobileTitle} variant="drawer">
      <nav aria-label={strings.nav.mainLabel}>
        {ROOM_CATEGORIES.map((room) => {
          const config = NAVIGATION[room]
          return (
            <Disclosure key={room} summary={config.label}>
              <ul className={styles.sublist} role="list">
                <li>
                  <Link to={ROUTES.browse(room)} onClick={close} className={styles.allLink}>
                    {strings.nav.shopAll(config.label)}
                  </Link>
                </li>
                {config.groups.flatMap((group) =>
                  group.types.map((type) => (
                    <li key={type}>
                      <Link to={`${ROUTES.browse(room)}?type=${type}`} onClick={close}>
                        {PRODUCT_TYPE_LABELS[type]}
                      </Link>
                    </li>
                  )),
                )}
              </ul>
            </Disclosure>
          )
        })}
      </nav>

      <div className={styles.account}>
        <p className={styles.accountTitle}>{strings.footer.company}</p>
        <Link to={ROUTES.shop} onClick={close}>
          {strings.catalogue.shopAllTitle}
        </Link>
        <Link to={ROUTES.about} onClick={close}>
          {strings.about.eyebrow}
        </Link>
        <Link to={ROUTES.contact} onClick={close}>
          {strings.contact.eyebrow}
        </Link>

        <p className={styles.accountTitle}>{strings.nav.accountLinks}</p>
        <Link to={accountPath} onClick={close}>
          {authStatus === 'authenticated' ? strings.account.overview : strings.auth.signIn}
        </Link>
        <Link to={ROUTES.wishlist} onClick={close}>
          {strings.header.wishlist}
        </Link>
        <Link to={ROUTES.cart} onClick={close}>
          {strings.header.cart}
        </Link>
      </div>
    </Modal>
  )
}
