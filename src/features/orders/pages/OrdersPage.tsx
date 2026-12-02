import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { formatDate, formatPrice } from '@/lib/format'
import { Container } from '@/components/ui/Container'
import { ResultsState } from '@/components/feedback/ResultsState'
import { useOrders } from '../hooks'
import styles from './OrdersPage.module.css'

export function OrdersPage() {
  const orders = useOrders()
  const list = orders.data ?? []

  return (
    <Container>
      <nav aria-label="Account" className={styles.breadcrumb}>
        <Link to={ROUTES.account.root}>{strings.account.overview}</Link>
      </nav>
      <h1 className={styles.title}>{strings.orders.title}</h1>

      <ResultsState
        isPending={orders.isPending}
        isError={orders.isError}
        isEmpty={list.length === 0}
        emptyTitle={strings.orders.empty}
        onRetry={() => void orders.refetch()}
      >
        <ul className={styles.list} role="list">
          {list.map((order) => (
            <li key={order.id} className={styles.order}>
              <header className={styles.header}>
                <div>
                  <p className={styles.id}>{order.id}</p>
                  <p className={styles.meta}>
                    {formatDate(order.placedAt)} · {strings.orders.items(order.items.length)}
                  </p>
                </div>
                <span className={styles.status} data-status={order.status}>
                  {strings.orders.status[order.status]}
                </span>
              </header>
              <ul className={styles.items} role="list">
                {order.items.map((item) => (
                  <li key={item.productId}>
                    <img src={item.image} alt="" width={64} height={48} />
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>{formatPrice(item.unitPriceMinor * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.total}>
                {strings.checkout.total}: <strong>{formatPrice(order.totalMinor)}</strong>
              </p>
              <Link to={ROUTES.account.trackOrder(order.id)} className={styles.track}>
                {strings.tracking.track}
              </Link>
            </li>
          ))}
        </ul>
      </ResultsState>
    </Container>
  )
}
