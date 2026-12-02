import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { strings } from '@/constants/strings/en'
import { isApiError } from '@/services/http/ApiError'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { removeCoupon } from '../cartSlice'
import { selectAppliedCoupon, selectCartSubtotalMinor } from '../selectors'
import { useApplyCoupon } from '../hooks'
import styles from './CouponForm.module.css'

const couponSchema = z.object({
  code: z
    .string()
    .trim()
    .min(3, strings.shop.cart.couponInvalid)
    .max(20, strings.shop.cart.couponInvalid)
    .regex(/^[A-Za-z0-9]+$/, strings.shop.cart.couponInvalid),
})

type CouponValues = z.infer<typeof couponSchema>

/** Applies a discount code. The server decides whether it applies. Only the code is kept in the cart. */
export function CouponForm() {
  const dispatch = useAppDispatch()
  const subtotalMinor = useAppSelector(selectCartSubtotalMinor)
  const applied = useAppSelector(selectAppliedCoupon)
  const apply = useApplyCoupon(subtotalMinor)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CouponValues>({ resolver: zodResolver(couponSchema), defaultValues: { code: '' } })

  const onSubmit = ({ code }: CouponValues) => {
    apply.mutate(code.toUpperCase(), { onSuccess: () => reset({ code: '' }) })
  }

  const serverMessage = apply.error && isApiError(apply.error) ? apply.error.message : strings.shop.cart.couponInvalid

  if (applied) {
    return (
      <div className={styles.applied} role="status">
        <p>{strings.shop.cart.couponApplied(applied.code)}</p>
        <button type="button" className={styles.remove} onClick={() => dispatch(removeCoupon())}>
          {strings.shop.cart.couponRemove}
        </button>
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate aria-label={strings.shop.cart.couponTitle}>
      <Input
        label={strings.shop.cart.couponTitle}
        placeholder={strings.shop.cart.couponPlaceholder}
        autoComplete="off"
        maxLength={20}
        error={errors.code?.message}
        {...register('code')}
      />
      <Button type="submit" variant="secondary" loading={apply.isPending}>
        {strings.shop.cart.couponApply}
      </Button>
      {apply.isError && (
        <p role="alert" className={styles.error}>
          {serverMessage}
        </p>
      )}
    </form>
  )
}
