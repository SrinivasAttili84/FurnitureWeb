import type { ReactNode } from 'react'
import { strings } from '@/constants/strings/en'
import { computeOrderTotals } from '@/features/cart/totals'
import { formatPrice } from '@/lib/format'
import type { MinorUnits } from '@/types/domain'
import styles from './OrderSummary.module.css'

interface OrderSummaryProps {
  title?: string
  subtotalMinor: MinorUnits
  /** Coupon discount in paise. Zero or undefined hides the row. */
  discountMinor?: MinorUnits
  discountLabel?: string
  /** Delivery fee in paise. Undefined means the PIN code is not known yet. */
  shippingMinor?: MinorUnits
  footer?: ReactNode
  children?: ReactNode
}

/**
 * Shared price breakdown for cart and checkout. These are estimates. The server prices the order
 * when it is placed, and that figure is the one the customer pays.
 */
export function OrderSummary({
  title = strings.cart.orderSummary,
  subtotalMinor,
  discountMinor,
  discountLabel,
  shippingMinor,
  footer,
  children,
}: OrderSummaryProps) {
  const totals = computeOrderTotals({ subtotalMinor, discountMinor, shippingMinor })

  return (
    <aside className={styles.summary} aria-labelledby="order-summary-title">
      <h2 id="order-summary-title" className={styles.title}>
        {title}
      </h2>
      {children}
      <dl className={styles.rows}>
        <div>
          <dt>{strings.cart.subtotal}</dt>
          <dd>{formatPrice(totals.subtotalMinor)}</dd>
        </div>
        {totals.discountMinor > 0 && (
          <div>
            <dt>{discountLabel ?? strings.shop.checkout.discount}</dt>
            <dd className={styles.discount}>−{formatPrice(totals.discountMinor)}</dd>
          </div>
        )}
        <div>
          <dt>{strings.cart.delivery}</dt>
          <dd>
            {totals.shippingMinor === undefined
              ? strings.shop.cart.shippingAtCheckout
              : totals.shippingMinor === 0
                ? strings.shop.checkout.shippingFree
                : formatPrice(totals.shippingMinor)}
          </dd>
        </div>
      </dl>
      <div className={styles.total}>
        <span>{totals.shippingMinor === undefined ? strings.shop.cart.estimatedTotal : strings.cart.total}</span>
        <strong>{formatPrice(totals.totalMinor)}</strong>
      </div>
      {footer}
    </aside>
  )
}
