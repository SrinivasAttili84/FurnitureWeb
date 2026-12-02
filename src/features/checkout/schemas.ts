import { z } from 'zod'
import { DELIVERY_METHODS, PAYMENT_METHODS } from '@/constants/enums'
import { strings } from '@/constants/strings/en'
import { MOBILE_REGEX, PIN_CODE_REGEX } from '@/lib/validation'

const t = strings.checkout

export const addressSchema = z.object({
  fullName: z.string().trim().min(2, t.required),
  phone: z.string().regex(MOBILE_REGEX, strings.auth.phoneInvalid),
  line1: z.string().trim().min(5, t.required),
  line2: z.string().trim().optional(),
  city: z.string().trim().min(2, t.required),
  state: z.string().trim().min(2, t.required),
  pinCode: z.string().regex(PIN_CODE_REGEX, t.pinInvalid),
  deliveryMethod: z.enum(DELIVERY_METHODS),
  /** Radio values are strings: 'yes' | 'no'. */
  liftAvailable: z.enum(['yes', 'no']),
  /** Select value, '0' for ground floor up to '20'. */
  floor: z.string().regex(/^([0-9]|1[0-9]|20)$/, t.required),
  instructions: z.string().max(300).optional(),
})

export const paymentSchema = z.object({
  paymentMethod: z.enum(PAYMENT_METHODS, { error: t.paymentRequired }),
})

export type AddressFormValues = z.infer<typeof addressSchema>
export type PaymentFormValues = z.infer<typeof paymentSchema>
