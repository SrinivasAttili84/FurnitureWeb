import { createBrowserRouter } from 'react-router'
import { RootLayout } from '@/routes/RootLayout'
import { RequireAuth } from '@/routes/RequireAuth'
import { RouteErrorPage } from '@/routes/RouteErrorPage'
import { NotFoundPage } from '@/routes/NotFoundPage'

/**
 * Central route table. Pages load lazily so each feature ships as its own chunk.
 * Route patterns are declared here; the paths they build live in constants/routes.ts.
 */
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('@/features/home')).HomePage }),
      },
      {
        path: 'shop',
        lazy: async () => ({ Component: (await import('@/features/catalog')).ShopAllPage }),
      },
      {
        path: 'browse/:category',
        lazy: async () => ({ Component: (await import('@/features/catalog')).ProductListingPage }),
      },
      {
        path: 'collections/:slug',
        lazy: async () => ({ Component: (await import('@/features/catalog')).CollectionPage }),
      },
      {
        path: 'about',
        lazy: async () => ({ Component: (await import('@/features/info')).AboutPage }),
      },
      {
        path: 'contact',
        lazy: async () => ({ Component: (await import('@/features/info')).ContactPage }),
      },
      {
        path: 'search',
        lazy: async () => ({ Component: (await import('@/features/catalog')).SearchPage }),
      },
      {
        path: 'products/:slug',
        lazy: async () => ({ Component: (await import('@/features/product')).ProductDetailPage }),
      },
      {
        path: 'cart',
        lazy: async () => ({ Component: (await import('@/features/cart')).CartPage }),
      },
      {
        path: 'wishlist',
        lazy: async () => ({ Component: (await import('@/features/wishlist')).WishlistPage }),
      },
      {
        path: 'login',
        lazy: async () => ({ Component: (await import('@/features/auth')).LoginPage }),
      },
      {
        path: 'register',
        lazy: async () => ({ Component: (await import('@/features/auth')).RegisterPage }),
      },
      {
        element: <RequireAuth />,
        children: [
          {
            path: 'checkout/address',
            lazy: async () => ({ Component: (await import('@/features/checkout')).AddressPage }),
          },
          {
            path: 'checkout/payment',
            lazy: async () => ({ Component: (await import('@/features/checkout')).PaymentPage }),
          },
          {
            path: 'checkout/success/:orderId',
            lazy: async () => ({ Component: (await import('@/features/checkout')).OrderSuccessPage }),
          },
          {
            path: 'account',
            lazy: async () => ({ Component: (await import('@/features/account')).AccountOverviewPage }),
          },
          {
            path: 'account/addresses',
            lazy: async () => ({ Component: (await import('@/features/account')).AddressBookPage }),
          },
          {
            path: 'account/orders',
            lazy: async () => ({ Component: (await import('@/features/orders')).OrdersPage }),
          },
          {
            path: 'account/orders/:orderId/track',
            lazy: async () => ({ Component: (await import('@/features/orders')).OrderTrackingPage }),
          },
        ],
      },
      { path: '*', Component: NotFoundPage },
    ],
  },
], { basename: import.meta.env.BASE_URL.replace(/\/$/, '') })
