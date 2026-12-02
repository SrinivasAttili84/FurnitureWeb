import { z } from 'zod'
import { strings } from '@/constants/strings/en'

export const newsletterSchema = z.object({
  email: z.email({ error: strings.sections.newsletterError }),
})

export type NewsletterValues = z.infer<typeof newsletterSchema>
