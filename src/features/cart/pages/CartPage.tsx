import { useNavigate } from 'react-router'
import { useAppSelector } from '@/app/hooks'
import { selectCartLines, selectCartSubtotalMinor } from '../selectors'
import { useAppliedDiscount } from '../hooks'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { EmptyState } from '@/components/feedback/EmptyState'
import { OrderSummary } from '@/components/commerce/OrderSummary'
import { CartLineItem } from '../components/CartLineItem'
import { CouponForm } from '../components/CouponForm'
import styles from './CartPage.module.css'

export function CartPage() {
  const navigate = useNavigate()
  const lines = useAppSelector(selectCartLines)
  const subtotalMinor = useAppSelector(selectCartSubtotalMinor)
  const discount = useAppliedDiscount(subtotalMinor)
  const count = lines.reduce((sum, line) => sum + line.quantity, 0)

  if (lines.length === 0) {
    return (
      <Container>
        <EmptyState
          title={strings.cart.empty}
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
      <h1 className={styles.title}>{strings.cart.title}</h1>
      <p className={styles.count}>{strings.cart.items(count)}</p>

      <div className={styles.layout}>
        <ul className={styles.list} role="list">
          {lines.map((line) => (
            <CartLineItem key={line.key} line={line} />
          ))}
        </ul>

        <div>
          <CouponForm />
          {discount.invalid && (
            <p role="alert" className={styles.couponNote}>
              {strings.shop.cart.couponInvalid}
            </p>
          )}
          <OrderSummary
            subtotalMinor={subtotalMinor}
            discountMinor={discount.invalid ? 0 : discount.discountMinor}
            discountLabel={discount.label}
            footer={
              <Button fullWidth onClick={() => navigate(ROUTES.checkout.address)}>
                {strings.cart.checkout}
              </Button>
            }
          />
        </div>
      </div>
    </Container>
  )
}
