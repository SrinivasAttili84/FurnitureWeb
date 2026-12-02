/** Every REST path used by the app. Paths are relative to VITE_API_BASE_URL. */
export const endpoints = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    refresh: '/auth/refresh',
    logout: '/auth/logout',
    me: '/auth/me',
  },
  products: {
    list: '/products',
    detail: (slug: string) => `/products/${slug}`,
  },
  delivery: {
    /** Serviceability and fee for a PIN code. Accepts ?subtotalMinor and ?method. */
    pinCheck: (pinCode: string) => `/delivery/serviceability/${pinCode}`,
  },
  checkout: {
    couponValidate: '/checkout/coupons/validate',
  },
  orders: {
    list: '/orders',
    create: '/orders',
    detail: (orderId: string) => `/orders/${orderId}`,
    /** Server verifies the provider payment reference, then marks the order paid. */
    confirmPayment: (orderId: string) => `/orders/${orderId}/payment/confirm`,
  },
  account: {
    addresses: {
      list: '/account/addresses',
      create: '/account/addresses',
      remove: (addressId: string) => `/account/addresses/${addressId}`,
    },
  },
  contact: {
    submit: '/contact',
  },
  newsletter: {
    subscribe: '/newsletter/subscribe',
  },
} as const
