import { describe, expect, it } from 'vitest'
import { isValidPinCode } from './validation'

describe('isValidPinCode', () => {
  it.each(['560001', '500081'])('accepts %s', (value) => {
    expect(isValidPinCode(value)).toBe(true)
  })

  it.each(['012345', '12345', '1234567', 'abcdef'])('rejects %s', (value) => {
    expect(isValidPinCode(value)).toBe(false)
  })
})
