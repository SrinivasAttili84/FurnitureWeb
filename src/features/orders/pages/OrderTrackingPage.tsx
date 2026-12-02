import { Link, useParams } from 'react-router'
import { ORDER_STATUSES, type OrderStatus } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { formatDate, formatPrice } from '@/lib/format'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Spinner } from '@/components/ui/Spinner'
import { ResultsState } from '@/components/feedback/ResultsState'
import { useOrder } from '../hooks'
import styles from './OrderTrackingPage.module.css'

const ESTIMATED_DAYS = 7

export function OrderTrackingPage() {
  const { orderId } = useParams()
  const order = useOrder(orderId)

  return (
    <Container>
      <ResultsState
        isPending={order.isPending}
        isError={order.isError}
        isEmpty={!order.data}
        emptyTitle={strings.tracking.notFound}
        onRetry={() => void order.refetch()}
        loading={
          <div className={styles.loading}>
            <Spinner />
          </div>
        }
      >
        {order.data && <Tracking order={order.data} />}
      </ResultsState>
    </Container>
  )
}

function Tracking({ order }: { order: NonNullable<ReturnType<typeof useOrder>['data']> }) {
  const currentIndex = ORDER_STATUSES.indexOf(order.status as OrderStatus)
  const placed = new Date(order.placedAt)
  const estimated = new Date(placed.getTime() + ESTIMATED_DAYS * 24 * 60 * 60 * 1000)
  const isDelivered = order.status === 'delivered'

  return (
    <>
      <PageHeader
        title={strings.tracking.title(order.id)}
        eyebrow={strings.tracking.eyebrow}
        description={strings.tracking.placedOn(formatDate(order.placedAt))}
        breadcrumb={[
          { label: strings.common.home, to: ROUTES.home },
          { label: strings.account.overview, to: ROUTES.account.root },
          { label: strings.orders.title, to: ROUTES.account.orders },
          { label: strings.tracking.eyebrow },
        ]}
      />

      <div className={styles.layout}>
        <section aria-labelledby="timeline-title" className={styles.timelineSection}>
          <h2 id="timeline-title" className={styles.sectionTitle}>
            {strings.orders.trackingTitle}
          </h2>
          <p className={styles.estimate}>
            {isDelivered ? strings.tracking.delivered : strings.tracking.estimated(formatDate(estimated.toISOString()))}
          </p>
          <ol className={styles.timeline}>
            {ORDER_STATUSES.map((status, index) => {
              const state = index < currentIndex || isDelivered ? 'done' : index === currentIndex ? 'current' : 'upcoming'
              const copy = strings.tracking.steps[status]
              return (
                <li key={status} className={styles.step} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
                  <span className={styles.marker} aria-hidden="true" />
                  <div className={styles.stepBody}>
                    <p className={styles.stepTitle}>{copy.title}</p>
                    <p className={styles.stepText}>{copy.body}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </section>

        <aside className={styles.side} aria-label={strings.orders.title}>
          <Card tone="muted" padding="lg">
            <h2 className={styles.sectionTitle}>{strings.tracking.itemsTitle}</h2>
            <ul className={styles.items} role="list">
              {order.items.map((item) => (
                <li key={item.productId} className={styles.item}>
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
          </Card>

          <Card padding="lg">
            <h2 className={styles.sectionTitle}>{strings.tracking.deliveryTitle}</h2>
            <address className={styles.address}>
              {order.address.fullName}
              <br />
              {order.address.line1}
              {order.address.line2 && (
                <>
                  <br />
                  {order.address.line2}
                </>
              )}
              <br />
              {order.address.city}, {order.address.state} {order.address.pinCode}
            </address>
          </Card>

          <p className={styles.help}>
            {strings.tracking.help}{' '}
            <Link to={ROUTES.contact}>{strings.contact.eyebrow}</Link>
          </p>
          <Link to={ROUTES.account.orders} className={styles.back}>
            {strings.tracking.back}
          </Link>
        </aside>
      </div>
    </>
  )
}
