import { z } from 'zod'
import { strings } from '@/constants/strings/en'
import { MOBILE_REGEX } from '@/lib/validation'

const t = strings.auth

export const loginSchema = z.object({
  email: z.email(t.emailInvalid),
  password: z.string().min(8, t.passwordMin),
})

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, t.nameMin),
    email: z.email(t.emailInvalid),
    phone: z.string().regex(MOBILE_REGEX, t.phoneInvalid),
    password: z.string().min(8, t.passwordMin),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: t.passwordMismatch,
    path: ['confirmPassword'],
  })

export type LoginFormValues = z.infer<typeof loginSchema>
export type RegisterFormValues = z.infer<typeof registerSchema>
