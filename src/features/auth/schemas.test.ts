import { describe, expect, it } from 'vitest'
import { registerSchema } from './schemas'

const base = {
  name: 'Ananya Rao',
  email: 'ananya@example.com',
  phone: '9876543210',
  password: 'password123',
  confirmPassword: 'password123',
}

describe('registerSchema', () => {
  it('accepts matching passwords', () => {
    expect(registerSchema.safeParse(base).success).toBe(true)
  })

  it('flags mismatched passwords on confirmPassword', () => {
    const result = registerSchema.safeParse({ ...base, confirmPassword: 'different1' })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['confirmPassword'])
    }
  })
})
