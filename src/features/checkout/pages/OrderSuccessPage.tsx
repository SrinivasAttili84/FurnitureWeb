import { Link, useParams } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { formatPrice } from '@/lib/format'
import { Container } from '@/components/ui/Container'
import { Spinner } from '@/components/ui/Spinner'
import { ErrorState } from '@/components/feedback/ErrorState'
import { useOrder } from '@/features/orders/hooks'
import { CheckoutSteps } from '../components/CheckoutSteps'
import styles from './CheckoutPage.module.css'

export function OrderSuccessPage() {
  const { orderId } = useParams()
  const order = useOrder(orderId)

  if (order.isPending) {
    return (
      <Container>
        <div className={styles.center}>
          <Spinner />
        </div>
      </Container>
    )
  }

  if (order.isError || !order.data) {
    return <ErrorState onRetry={() => void order.refetch()} />
  }

  const data = order.data

  return (
    <Container>
      <CheckoutSteps current={3} />
      <section className={styles.card} aria-labelledby="success-title">
        <h1 id="success-title">{strings.checkout.confirmed}</h1>
        <p className={styles.secure}>
          {strings.checkout.orderId}: <strong>{data.id}</strong> · {strings.checkout.paid}:{' '}
          {formatPrice(data.totalMinor)} ({strings.checkout.paymentMethods[data.paymentMethod]})
        </p>
        <h2 className={styles.cardTitle}>{strings.checkout.deliveryAddress}</h2>
        <p>
          {data.address.fullName}, {data.address.line1}, {data.address.city} {data.address.pinCode}
        </p>
        <ul className={styles.itemList}>
          {data.items.map((item) => (
            <li key={item.productId}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>{formatPrice(item.unitPriceMinor * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <Link to={ROUTES.account.orders} className={styles.linkPrimary}>
            {strings.checkout.trackOrder}
          </Link>
          <Link to={ROUTES.home} className={styles.linkSecondary}>
            {strings.checkout.continueShopping}
          </Link>
        </div>
      </section>
    </Container>
  )
}
