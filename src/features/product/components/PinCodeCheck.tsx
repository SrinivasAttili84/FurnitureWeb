import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { strings } from '@/constants/strings/en'
import { formatPrice } from '@/lib/format'
import type { MinorUnits } from '@/types/domain'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { usePinCodeCheck } from '../hooks'
import { pinCheckSchema, type PinCheckFormValues } from '../schemas'
import styles from './PinCodeCheck.module.css'

/** Delivery check for a PIN code. Shows whether it is serviceable, the delivery fee and the ETA. */
export function PinCodeCheck({ subtotalMinor }: { subtotalMinor: MinorUnits }) {
  const check = usePinCodeCheck()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PinCheckFormValues>({
    resolver: zodResolver(pinCheckSchema),
    defaultValues: { pinCode: '' },
  })

  const onSubmit = (values: PinCheckFormValues) => check.mutate({ pinCode: values.pinCode, subtotalMinor })
  const result = check.data

  return (
    <section className={styles.wrapper} aria-labelledby="pin-check-title">
      <h4 id="pin-check-title">{strings.product.pinLabel}</h4>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        <Input
          label={strings.product.pinPlaceholder}
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={6}
          error={errors.pinCode?.message}
          {...register('pinCode')}
        />
        <Button type="submit" variant="secondary" loading={check.isPending}>
          {strings.product.pinCheck}
        </Button>
      </form>
      {check.isError && <p className={styles.error}>{check.error.message}</p>}
      {result && (
        <div role="status" className={styles.result}>
          <p className={result.serviceable ? styles.ok : styles.error}>
            {result.serviceable ? strings.product.pinServiceable(result.etaDays ?? 0) : strings.product.pinUnserviceable}
          </p>
          {result.serviceable && result.feeMinor !== undefined && (
            <p className={styles.fee}>
              {result.freeShippingApplied
                ? strings.shop.detail.shippingFree
                : strings.shop.detail.shippingFee(formatPrice(result.feeMinor))}
            </p>
          )}
          {result.serviceable && !result.freeShippingApplied && result.freeShippingAboveMinor !== undefined && (
            <p className={styles.fee}>{strings.shop.detail.freeAbove(formatPrice(result.freeShippingAboveMinor))}</p>
          )}
        </div>
      )}
    </section>
  )
}
