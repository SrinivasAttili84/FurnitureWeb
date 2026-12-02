import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery } from '@tanstack/react-query'
import { Navigate, useNavigate } from 'react-router'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { selectCartLines, selectCartSubtotalMinor } from '@/features/cart/selectors'
import { clearCart as clearCartAction } from '@/features/cart/cartSlice'
import { useAppliedDiscount } from '@/features/cart/hooks'
import { deliveryApi } from '@/features/product/api'
import { useConfirmPayment, useCreateOrder } from '@/features/orders/hooks'
import { clearDraft } from '../checkoutSlice'
import { paymentSchema, type PaymentFormValues } from '../schemas'
import { PAYMENT_METHODS } from '@/constants/enums'
import { queryKeys } from '@/constants/queryKeys'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { formatPrice } from '@/lib/format'
import { isApiError } from '@/services/http/ApiError'
import { getPaymentGateway, isPaymentConfigured, PaymentNotConfiguredError } from '@/services/payments/gateway'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { RadioCard } from '@/components/ui/RadioCard'
import { OrderSummary } from '@/components/commerce/OrderSummary'
import { CheckoutSteps } from '../components/CheckoutSteps'
import styles from './CheckoutPage.module.css'

/**
 * Payment step. Totals come from the server: the delivery fee is quoted for the current subtotal,
 * and the order is priced again when it is created. Payment itself is delegated to the registered
 * payment gateway. Without one, the order cannot be placed and nothing is charged.
 */
export function PaymentPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const draft = useAppSelector((state) => state.checkout.draft)
  const lines = useAppSelector(selectCartLines)
  const subtotalMinor = useAppSelector(selectCartSubtotalMinor)
  const discount = useAppliedDiscount(subtotalMinor)
  const createOrder = useCreateOrder()
  const confirmPayment = useConfirmPayment()
  const [submitError, setSubmitError] = useState<string | null>(null)

  const pinCode = draft?.address.pinCode ?? ''
  const method = draft?.delivery.method ?? 'standard'
  const quote = useQuery({
    queryKey: queryKeys.delivery.quote(pinCode, subtotalMinor, method),
    queryFn: () => deliveryApi.checkPinCode({ pinCode, subtotalMinor, method }),
    enabled: Boolean(draft) && subtotalMinor > 0,
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: { paymentMethod: draft?.paymentMethod ?? undefined },
  })

  if (lines.length === 0) return <Navigate to={ROUTES.cart} replace />
  if (!draft) return <Navigate to={ROUTES.checkout.address} replace />

  const paymentConfigured = isPaymentConfigured()
  const shippingMinor = quote.data?.serviceable ? quote.data.feeMinor : undefined

  const onSubmit = async ({ paymentMethod }: PaymentFormValues) => {
    setSubmitError(null)
    if (!paymentConfigured) {
      setSubmitError(strings.shop.checkout.paymentNotConnectedBody)
      return
    }
    try {
      // The order is created as pending. It is only marked paid after the gateway and the server agree.
      const order = await createOrder.mutateAsync({
        address: draft.address,
        delivery: draft.delivery,
        paymentMethod,
        couponCode: discount.coupon && !discount.invalid ? discount.coupon.code : undefined,
        items: lines.map((line) => ({
          productId: line.productId,
          colourId: line.colourId,
          sizeId: line.sizeId,
          quantity: line.quantity,
        })),
      })
      const result = await getPaymentGateway().pay({ orderId: order.id, amountMinor: order.totalMinor, currency: 'INR' })
      await confirmPayment.mutateAsync({ orderId: order.id, paymentReference: result.paymentReference })
      dispatch(clearCartAction())
      dispatch(clearDraft())
      navigate(ROUTES.checkout.success(order.id), { replace: true })
    } catch (error) {
      setSubmitError(errorMessage(error))
    }
  }

  return (
    <Container>
      <CheckoutSteps current={2} />
      <form onSubmit={handleSubmit(onSubmit)} noValidate className={styles.layout}>
        <div className={styles.main}>
          {!paymentConfigured && (
            <section className={styles.notice} role="note" aria-labelledby="payment-notice-title">
              <h2 id="payment-notice-title" className={styles.cardTitle}>
                {strings.shop.checkout.paymentNotConnectedTitle}
              </h2>
              <p>{strings.shop.checkout.paymentNotConnectedBody}</p>
            </section>
          )}

          <section className={styles.card} aria-labelledby="payment-title">
            <h2 id="payment-title" className={styles.cardTitle}>
              {strings.checkout.paymentTitle}
            </h2>
            {submitError && (
              <p role="alert" className={styles.formError}>
                {submitError}
              </p>
            )}
            <div className={styles.options}>
              {PAYMENT_METHODS.map((method) => (
                <RadioCard
                  key={method}
                  value={method}
                  title={strings.checkout.paymentMethods[method]}
                  description={strings.checkout.paymentDescriptions[method]}
                  {...register('paymentMethod')}
                />
              ))}
            </div>
            {errors.paymentMethod && <p className={styles.formError}>{errors.paymentMethod.message}</p>}
            <p className={styles.secure}>{strings.shop.checkout.paymentSecure}</p>
          </section>

          <section className={styles.card} aria-labelledby="delivery-summary-title">
            <h2 id="delivery-summary-title" className={styles.cardTitle}>
              {strings.checkout.deliveryDetails}
            </h2>
            <p>
              {draft.address.fullName}
              <br />
              {draft.address.line1}
              {draft.address.line2 ? `, ${draft.address.line2}` : ''}
              <br />
              {draft.address.city}, {draft.address.state} {draft.address.pinCode}
              <br />
              {draft.address.phone}
            </p>
            {quote.data && !quote.data.serviceable && <p className={styles.formError}>{strings.shop.checkout.notServiceable}</p>}
          </section>

          <div className={styles.actions}>
            <Button variant="ghost" onClick={() => navigate(ROUTES.checkout.address)}>
              {strings.checkout.back}
            </Button>
            <Button type="submit" loading={createOrder.isPending || confirmPayment.isPending} disabled={!paymentConfigured}>
              {strings.checkout.placeOrder}
            </Button>
          </div>
          <p className={styles.secure}>{strings.checkout.paymentDisclaimer}</p>
        </div>

        <OrderSummary
          subtotalMinor={subtotalMinor}
          discountMinor={discount.invalid ? 0 : discount.discountMinor}
          discountLabel={discount.label}
          shippingMinor={shippingMinor}
        >
          <ul className={styles.itemList}>
            {lines.map((line) => (
              <li key={line.key}>
                <span>
                  {line.name} × {line.quantity}
                </span>
                <span>{formatPrice(line.unitPriceMinor * line.quantity)}</span>
              </li>
            ))}
          </ul>
        </OrderSummary>
      </form>
    </Container>
  )
}

function errorMessage(error: unknown): string {
  if (error instanceof PaymentNotConfiguredError) return strings.shop.checkout.paymentNotConnectedBody
  if (isApiError(error)) return error.message
  return strings.checkout.paymentFailed
}
