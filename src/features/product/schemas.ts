import { z } from 'zod'
import { strings } from '@/constants/strings/en'
import { PIN_CODE_REGEX } from '@/lib/validation'

export const pinCheckSchema = z.object({
  pinCode: z.string().regex(PIN_CODE_REGEX, strings.product.pinInvalid),
})

export type PinCheckFormValues = z.infer<typeof pinCheckSchema>
