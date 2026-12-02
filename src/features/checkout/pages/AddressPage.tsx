import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Navigate, useNavigate } from 'react-router'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { selectCartLines, selectCartSubtotalMinor } from '@/features/cart/selectors'
import { useAppliedDiscount } from '@/features/cart/hooks'
import { useAddresses } from '@/features/account'
import { deliveryApi } from '@/features/product/api'
import { cn } from '@/lib/cn'
import type { Address } from '@/types/domain'
import { setDraft } from '../checkoutSlice'
import { addressSchema, type AddressFormValues } from '../schemas'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { RadioCard } from '@/components/ui/RadioCard'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { Container } from '@/components/ui/Container'
import { OrderSummary } from '@/components/commerce/OrderSummary'
import { TruckIcon } from '@/components/ui/icons'
import { CheckoutSteps } from '../components/CheckoutSteps'
import styles from './CheckoutPage.module.css'

const FLOOR_OPTIONS = Array.from({ length: 21 }, (_, index) => index)

export function AddressPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const lines = useAppSelector(selectCartLines)
  const subtotalMinor = useAppSelector(selectCartSubtotalMinor)
  const draft = useAppSelector((state) => state.checkout.draft)
  const discount = useAppliedDiscount(subtotalMinor)
  const savedAddresses = useAddresses()
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null)
  const [checkError, setCheckError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      fullName: draft?.address.fullName ?? '',
      phone: draft?.address.phone ?? '',
      line1: draft?.address.line1 ?? '',
      line2: draft?.address.line2 ?? '',
      city: draft?.address.city ?? '',
      state: draft?.address.state ?? '',
      pinCode: draft?.address.pinCode ?? '',
      deliveryMethod: draft?.delivery.method ?? 'standard',
      liftAvailable: draft ? (draft.delivery.liftAvailable ? 'yes' : 'no') : 'yes',
      floor: String(draft?.delivery.floor ?? 0),
      instructions: draft?.delivery.instructions ?? '',
    },
  })

  if (lines.length === 0) return <Navigate to={ROUTES.cart} replace />

  /** Fills the form from a saved address. The customer can still edit any field. */
  const fillFromSavedAddress = (address: Address) => {
    setSelectedAddressId(address.id)
    setValue('fullName', address.fullName)
    setValue('phone', address.phone)
    setValue('line1', address.line1)
    setValue('line2', address.line2 ?? '')
    setValue('city', address.city)
    setValue('state', address.state)
    setValue('pinCode', address.pinCode)
  }

  const onSubmit = async (values: AddressFormValues) => {
    setCheckError(null)
    // Confirm the server can deliver to this PIN code before moving on.
    let quote
    try {
      quote = await deliveryApi.checkPinCode({ pinCode: values.pinCode, subtotalMinor, method: values.deliveryMethod })
    } catch {
      setCheckError(strings.errors.generic)
      return
    }
    if (!quote.serviceable) {
      setError('pinCode', { message: strings.shop.checkout.notServiceable })
      return
    }
    dispatch(
      setDraft({
        address: {
          fullName: values.fullName,
          phone: values.phone,
          line1: values.line1,
          line2: values.line2 || undefined,
          city: values.city,
          state: values.state,
          pinCode: values.pinCode,
        },
        delivery: {
          method: values.deliveryMethod,
          liftAvailable: values.liftAvailable === 'yes',
          floor: Number(values.floor),
          instructions: values.instructions?.trim() || undefined,
        },
      }),
    )
    navigate(ROUTES.checkout.payment)
  }

  return (
    <Container>
      <CheckoutSteps current={1} />
      {checkError && (
        <p role="alert" className={styles.formError}>
          {checkError}
        </p>
      )}
      <form onSubmit={handleSubmit(onSubmit)} noValidate className={styles.layout}>
        <div className={styles.main}>
          {savedAddresses.data && savedAddresses.data.length > 0 && (
            <section className={styles.card} aria-labelledby="saved-address-title">
              <h2 id="saved-address-title" className={styles.cardTitle}>
                {strings.shop.checkout.savedAddresses}
              </h2>
              <div className={styles.savedList}>
                {savedAddresses.data.map((address) => (
                  <button
                    key={address.id}
                    type="button"
                    aria-pressed={selectedAddressId === address.id}
                    className={cn(styles.savedAddress, selectedAddressId === address.id && styles.savedActive)}
                    onClick={() => fillFromSavedAddress(address)}
                  >
                    <strong>{address.fullName}</strong>
                    <span>
                      {address.line1}, {address.city} {address.pinCode}
                    </span>
                  </button>
                ))}
              </div>
              <p className={styles.secure}>{strings.shop.checkout.newAddress}</p>
            </section>
          )}

          <section className={styles.card} aria-labelledby="address-title">
            <h2 id="address-title" className={styles.cardTitle}>
              {strings.checkout.addressTitle}
            </h2>
            <div className={styles.grid2}>
              <Input label={strings.checkout.fullName} autoComplete="name" error={errors.fullName?.message} {...register('fullName')} />
              <Input label={strings.checkout.phone} type="tel" inputMode="numeric" error={errors.phone?.message} {...register('phone')} />
            </div>
            <Input label={strings.checkout.line1} autoComplete="address-line1" error={errors.line1?.message} {...register('line1')} />
            <Input label={strings.checkout.line2} autoComplete="address-line2" error={errors.line2?.message} {...register('line2')} />
            <div className={styles.grid2}>
              <Input label={strings.checkout.city} autoComplete="address-level2" error={errors.city?.message} {...register('city')} />
              <Input label={strings.checkout.state} autoComplete="address-level1" error={errors.state?.message} {...register('state')} />
            </div>
            <Input label={strings.checkout.pinCode} inputMode="numeric" maxLength={6} autoComplete="postal-code" error={errors.pinCode?.message} {...register('pinCode')} />
          </section>

          <section className={styles.card} aria-labelledby="delivery-method-title">
            <h2 id="delivery-method-title" className={styles.cardTitle}>
              <TruckIcon width={18} height={18} /> {strings.checkout.deliveryMethodTitle}
            </h2>
            <div className={styles.options}>
              <RadioCard
                value="standard"
                title={strings.checkout.deliveryStandard}
                description={strings.checkout.deliveryStandardEta}
                {...register('deliveryMethod')}
              />
              <RadioCard
                value="express"
                title={strings.checkout.deliveryExpress}
                description={strings.checkout.deliveryExpressEta}
                {...register('deliveryMethod')}
              />
            </div>
          </section>

          <section className={styles.card} aria-labelledby="furniture-delivery-title">
            <h2 id="furniture-delivery-title" className={styles.cardTitle}>
              {strings.checkout.furnitureDelivery}
            </h2>
            <fieldset className={styles.fieldset}>
              <legend className="visually-hidden">{strings.checkout.liftAvailable}</legend>
              <RadioCard value="yes" title={strings.checkout.liftYes} {...register('liftAvailable')} />
              <RadioCard value="no" title={strings.checkout.liftNo} {...register('liftAvailable')} />
            </fieldset>
            <div className={styles.grid2}>
              <Select label={strings.checkout.floor} error={errors.floor?.message} {...register('floor')}>
                {FLOOR_OPTIONS.map((floor) => (
                  <option key={floor} value={String(floor)}>
                    {floor === 0 ? strings.checkout.floorGround : strings.checkout.floorN(floor)}
                  </option>
                ))}
              </Select>
            </div>
            <Textarea label={strings.checkout.instructions} maxLength={300} error={errors.instructions?.message} {...register('instructions')} />
          </section>

          <div className={styles.actions}>
            <Button variant="ghost" onClick={() => navigate(ROUTES.cart)}>
              {strings.checkout.back}
            </Button>
            <Button type="submit">{strings.common.continue}</Button>
          </div>
        </div>

        <OrderSummary
          subtotalMinor={subtotalMinor}
          discountMinor={discount.invalid ? 0 : discount.discountMinor}
          discountLabel={discount.label}
          footer={<p className={styles.secure}>{strings.common.currencyNote}</p>}
        />
      </form>
    </Container>
  )
}
