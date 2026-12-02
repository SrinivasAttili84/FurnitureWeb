/**
 * Payment boundary. The app never handles card or bank details. A real provider (Razorpay, Stripe
 * or similar) registers an implementation at startup with `registerPaymentGateway`. The provider's
 * SDK or hosted page collects payment. The resolved reference is then sent to the server, which
 * verifies it with the provider (usually through a webhook) before marking the order as paid.
 *
 * Until a provider is registered, `pay` rejects with PaymentNotConfiguredError. Nothing is faked.
 */

export interface PaymentSession {
  orderId: string
  amountMinor: number
  currency: 'INR'
  customerEmail?: string
}

export interface PaymentResult {
  /** Provider reference for the successful payment. The server verifies it, never the client. */
  paymentReference: string
}

export interface PaymentGateway {
  readonly name: string
  /** Resolves only when the provider reports that the customer completed payment. */
  pay(session: PaymentSession): Promise<PaymentResult>
}

export class PaymentNotConfiguredError extends Error {
  constructor() {
    super('Online payment is not connected in this environment.')
    this.name = 'PaymentNotConfiguredError'
  }
}

let activeGateway: PaymentGateway | null = null

export function registerPaymentGateway(gateway: PaymentGateway): void {
  activeGateway = gateway
}

export function isPaymentConfigured(): boolean {
  return activeGateway !== null
}

export function getPaymentGateway(): PaymentGateway {
  if (!activeGateway) throw new PaymentNotConfiguredError()
  return activeGateway
}
