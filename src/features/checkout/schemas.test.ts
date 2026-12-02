import { describe, expect, it } from 'vitest'
import { addressSchema } from './schemas'

const valid = {
  fullName: 'Ananya Rao',
  phone: '9876543210',
  line1: '12 Sample Street',
  city: 'Hyderabad',
  state: 'Telangana',
  pinCode: '500081',
  deliveryMethod: 'standard',
  liftAvailable: 'yes',
  floor: '3',
}

describe('addressSchema', () => {
  it('accepts a complete address', () => {
    expect(addressSchema.safeParse(valid).success).toBe(true)
  })

  it('rejects an invalid PIN code', () => {
    expect(addressSchema.safeParse({ ...valid, pinCode: '12345' }).success).toBe(false)
  })

  it('rejects a floor above the supported maximum', () => {
    expect(addressSchema.safeParse({ ...valid, floor: '21' }).success).toBe(false)
  })
})
