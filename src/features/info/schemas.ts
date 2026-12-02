import { z } from 'zod'
import { strings } from '@/constants/strings/en'
import { MOBILE_REGEX } from '@/lib/validation'

const c = strings.contact
const topics = Object.keys(c.topicOptions) as [keyof typeof c.topicOptions, ...(keyof typeof c.topicOptions)[]]

export const contactSchema = z.object({
  name: z.string().trim().min(2, c.nameMin),
  email: z.email(c.emailInvalid),
  phone: z
    .string()
    .trim()
    .refine((value) => value === '' || MOBILE_REGEX.test(value), c.phoneInvalid),
  topic: z.enum(topics, { error: c.topicRequired }),
  message: z.string().trim().min(10, c.messageMin),
})

export type ContactValues = z.infer<typeof contactSchema>
