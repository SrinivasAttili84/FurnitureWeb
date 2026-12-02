import { describe, expect, it } from 'vitest'
import { getPaymentGateway, isPaymentConfigured, PaymentNotConfiguredError, registerPaymentGateway } from './gateway'

describe('payment gateway boundary', () => {
  it('refuses to produce a gateway until a provider is registered', () => {
    expect(isPaymentConfigured()).toBe(false)
    expect(() => getPaymentGateway()).toThrow(PaymentNotConfiguredError)
  })

  it('returns the registered provider once one is set', () => {
    registerPaymentGateway({ name: 'test', pay: async () => ({ paymentReference: 'ref' }) })
    expect(isPaymentConfigured()).toBe(true)
    expect(getPaymentGateway().name).toBe('test')
  })
})
