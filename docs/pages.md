# Pages and routes

Every page in the storefront, with its route and the component that renders it. Paths are built in
`src/constants/routes.ts`; route patterns are declared in `src/app/router.tsx`.

| # | Page | Route | Component |
|---|---|---|---|
| 1 | Home | `/` | `features/home/HomePage` |
| 2 | Shop all furniture | `/shop` | `catalog/ShopAllPage` |
| 3 | Living room | `/browse/living` | `catalog/ProductListingPage` |
| 4 | Bedroom | `/browse/bedroom` | `catalog/ProductListingPage` |
| 5 | Dining room | `/browse/dining` | `catalog/ProductListingPage` |
| 6 | Office furniture | `/browse/workspace` | `catalog/ProductListingPage` |
| 7 | Sofas | `/collections/sofas` | `catalog/CollectionPage` |
| 8 | Beds | `/collections/beds` | `catalog/CollectionPage` |
| 9 | Dining tables | `/collections/dining-tables` | `catalog/CollectionPage` |
| 10 | Chairs | `/collections/chairs` | `catalog/CollectionPage` |
| 11 | Wardrobes | `/collections/wardrobes` | `catalog/CollectionPage` |
| 12 | Storage and cabinets | `/collections/storage-cabinets` | `catalog/CollectionPage` |
| 13 | Product details | `/products/:slug` | `product/ProductDetailPage` |
| 14 | Search results | `/search?q=` | `catalog/SearchPage` |
| 15 | Wishlist | `/wishlist` | `wishlist/WishlistPage` |
| 16 | Shopping cart | `/cart` | `cart/CartPage` |
| 17 | Checkout | `/checkout/address`, `/checkout/payment`, `/checkout/success/:orderId` | `checkout/*` (sign-in required) |
| 18 | Login | `/login` | `auth/LoginPage` |
| 19 | Registration | `/register` | `auth/RegisterPage` |
| 20 | My account | `/account` | `account/AccountOverviewPage` (sign-in required) |
| 21 | My orders | `/account/orders` | `orders/OrdersPage` (sign-in required) |
| 22 | Order tracking | `/account/orders/:orderId/track` | `orders/OrderTrackingPage` (sign-in required) |
| 23 | About us | `/about` | `info/AboutPage` |
| 24 | Contact us | `/contact` | `info/ContactPage` |

Shared chrome on every page: announcement bar, site header with the mega menu, and site footer.

## Listing state

Shop all, room and collection pages keep their state in the URL, so a filtered view can be shared or
restored with the back button:

| Parameter | Values | Meaning |
|---|---|---|
| `type` | a product type slug, such as `sofa` | Narrows to one product type within the page's scope |
| `sort` | `featured`, `price-asc`, `price-desc`, `newest` | Sort order |
| `price` | `under-10k`, `10k-25k`, `25k-50k`, `over-50k` | Price range, in paise on the API |
| `stock` | `1` | In-stock items only |
| `page` | 1, 2, ... | Page number (12 per page) |

Any change other than `page` resets to page 1.

## Home page sections, in order

1. Announcement bar (above the header, dismissible)
2. Header with navigation and mega menu
3. Hero banner
4. Shop by category (five rooms)
5. Featured collections (six collection cards)
6. Best sellers (product rail)
7. New arrivals (product rail)
8. Trending furniture (product rail)
9. Promotional banner
10. Customer testimonials
11. Brand benefits
12. Newsletter subscription (validated form)
13. Footer
