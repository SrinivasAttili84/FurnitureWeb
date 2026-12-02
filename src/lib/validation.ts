/** Indian PIN codes: 6 digits, first digit 1-9. */
export const PIN_CODE_REGEX = /^[1-9][0-9]{5}$/

/** Indian mobile numbers: 10 digits, starting 6-9. */
export const MOBILE_REGEX = /^[6-9][0-9]{9}$/

export function isValidPinCode(value: string): boolean {
  return PIN_CODE_REGEX.test(value)
}
