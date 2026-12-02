import { z } from 'zod'
import { strings } from '@/constants/strings/en'
import { MOBILE_REGEX, PIN_CODE_REGEX } from '@/lib/validation'

const t = strings.checkout

export const addressBookSchema = z.object({
  fullName: z.string().trim().min(2, t.required),
  phone: z.string().regex(MOBILE_REGEX, strings.auth.phoneInvalid),
  line1: z.string().trim().min(5, t.required),
  line2: z.string().trim().max(120).optional(),
  city: z.string().trim().min(2, t.required),
  state: z.string().trim().min(2, t.required),
  pinCode: z.string().regex(PIN_CODE_REGEX, t.pinInvalid),
})

export type AddressBookValues = z.infer<typeof addressBookSchema>
