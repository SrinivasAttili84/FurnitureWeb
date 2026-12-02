/** Central route paths. Never hard-code a path string in a component. */
export const ROUTES = {
  home: '/',
  shop: '/shop',
  browse: (category: string) => `/browse/${category}`,
  collection: (slug: string) => `/collections/${slug}`,
  search: '/search',
  product: (slug: string) => `/products/${slug}`,
  cart: '/cart',
  wishlist: '/wishlist',
  checkout: {
    address: '/checkout/address',
    payment: '/checkout/payment',
    success: (orderId: string) => `/checkout/success/${orderId}`,
  },
  about: '/about',
  contact: '/contact',
  login: '/login',
  register: '/register',
  account: {
    root: '/account',
    orders: '/account/orders',
    addresses: '/account/addresses',
    trackOrder: (orderId: string) => `/account/orders/${orderId}/track`,
  },
} as const
