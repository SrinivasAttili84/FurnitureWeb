import type { ProductListParams } from '@/types/domain'

/** TanStack Query key factories. Keep keys hierarchical so invalidation stays precise. */
export const queryKeys = {
  products: {
    all: ['products'] as const,
    list: (params: ProductListParams) => ['products', 'list', params] as const,
    detail: (slug: string) => ['products', 'detail', slug] as const,
  },
  delivery: {
    pinCheck: (pinCode: string) => ['delivery', 'pin-check', pinCode] as const,
    quote: (pinCode: string, subtotalMinor: number, method: string) =>
      ['delivery', 'quote', pinCode, subtotalMinor, method] as const,
  },
  checkout: {
    coupon: (code: string, subtotalMinor: number) => ['checkout', 'coupon', code, subtotalMinor] as const,
  },
  orders: {
    all: ['orders'] as const,
    list: () => ['orders', 'list'] as const,
    detail: (orderId: string) => ['orders', 'detail', orderId] as const,
  },
  account: {
    addresses: ['account', 'addresses'] as const,
  },
} as const
