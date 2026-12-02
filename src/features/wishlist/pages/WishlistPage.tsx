import { Link, useNavigate } from 'react-router'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { addItem } from '@/features/cart/cartSlice'
import { removeItem } from '../wishlistSlice'
import { selectWishlistItems } from '../selectors'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { formatPrice } from '@/lib/format'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { EmptyState } from '@/components/feedback/EmptyState'
import styles from './WishlistPage.module.css'

export function WishlistPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const items = useAppSelector(selectWishlistItems)

  if (items.length === 0) {
    return (
      <Container>
        <EmptyState
          title={strings.wishlist.title}
          message={strings.wishlist.empty}
          action={
            <Button variant="secondary" onClick={() => navigate(ROUTES.home)}>
              {strings.common.backToShopping}
            </Button>
          }
        />
      </Container>
    )
  }

  return (
    <Container>
      <h1 className={styles.title}>{strings.wishlist.title}</h1>
      <ul className={styles.grid} role="list">
        {items.map((item) => (
          <li key={item.id} className={styles.card}>
            <Link to={ROUTES.product(item.slug)} className={styles.image}>
              <img src={item.image} alt="" width={320} height={240} loading="lazy" />
            </Link>
            <div className={styles.body}>
              <Link to={ROUTES.product(item.slug)} className={styles.name}>
                {item.name}
              </Link>
              <p className={styles.price}>{formatPrice(item.priceMinor)}</p>
              {!item.inStock && <p className={styles.stock}>{strings.wishlist.outOfStock}</p>}
              <div className={styles.actions}>
                <Button
                  size="sm"
                  disabled={!item.inStock}
                  onClick={() => {
                    // Products with colour or size options are configured on their page, so the right variant is added.
                    if (item.hasOptions) {
                      navigate(ROUTES.product(item.slug))
                      return
                    }
                    dispatch(
                      addItem({
                        productId: item.id,
                        slug: item.slug,
                        name: item.name,
                        image: item.image,
                        unitPriceMinor: item.priceMinor,
                      }),
                    )
                    dispatch(removeItem(item.id))
                  }}
                >
                  {item.hasOptions ? strings.shop.wishlist.chooseOptions : strings.wishlist.moveToCart}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => dispatch(removeItem(item.id))}>
                  {strings.cart.remove}
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  )
}
