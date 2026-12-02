# Shopping features

How the listing, product page, cart, checkout and account address book work, and where each rule lives.

## Listing (`src/features/catalog`)

All listing state is in the URL, so views can be linked, shared and restored with the back button.

| Parameter | Meaning | Parsed in |
| --- | --- | --- |
| `type` | Product type, from the scope's types (chips) | `Catalogue.tsx` |
| `price` | One of `PRICE_RANGES` ids | `listingParams.ts` |
| `material` | Comma-separated `MATERIAL_FAMILIES` (any-of) | `listingParams.ts` |
| `colour` | Comma-separated `COLOUR_FAMILIES` (any-of) | `listingParams.ts` |
| `room` | One room, Shop all only | `listingParams.ts` |
| `stock` | `1` for in-stock only | `listingParams.ts` |
| `sort` | `featured`, `popular`, `price-asc`, `price-desc`, `newest` | `listingParams.ts` |
| `view` | `grid` (default) or `list` | `listingParams.ts` |
| `page` | Page number. Pagination is used, not load more | `Catalogue.tsx` |

Unknown values are dropped by `parseListingState`, so a hand-edited URL cannot send bad filters to the API.
Changing a filter or sort resets to page 1. Changing the view keeps the page.

Facets (material families, colour families, popularity, stock status, compare-at price) are computed by the
API. In the mock they come from `src/lib/catalogFacets.ts`. Client code never parses product text.

## Product page (`src/features/product`)

- Gallery: previous and next, thumbnails, keyboard arrows, and a zoom button. Zoom follows the pointer. Escape exits.
- Price: sale price, compare-at price, and the saving percentage.
- Stock: in stock, out of stock, and "Only N left" when stock is low.
- Delivery check: serviceability, ETA, and the delivery fee for the current subtotal, with the free-delivery threshold.
- Variants: colour and size. Material is a listing filter, not a purchase variant.

## Cart and coupons (`src/features/cart`)

- Redux Toolkit owns the cart and wishlist.
- The cart stores the applied coupon **code** and its label, not the discount. The discount is re-quoted with
  `useCouponQuote` whenever the subtotal changes, because minimum-spend and percentage rules depend on it.
- If a coupon no longer applies, the cart shows a notice and the discount is treated as zero.
- The server validates the code again when the order is created.

`computeOrderTotals` (`totals.ts`) is a display estimate only. It caps the discount at the subtotal and never
returns a negative total.

## Persistence (`src/app/store.ts`, `src/features/cart/persistence.ts`)

Only the cart, the coupon code and the wishlist are written to localStorage. Auth, checkout drafts (which hold
addresses), and UI state are never written.

Each stored record is validated on read with zod:

- Cart lines must have a valid key, quantity, price and image URL. Keys must match their parts.
- Images must be relative paths or `https://`, which blocks `javascript:` and protocol-relative URLs.
- Duplicate lines are dropped, and the list is capped.
- A bad coupon is dropped on its own. It never discards the cart lines.

The persist version is 2. Older wishlist entries get `hasOptions: false`.

## Checkout (`src/features/checkout`)

1. **Address.** Saved addresses (from the account, server-side) can fill the form. Before moving on, the step asks
   the server whether the PIN code is serviceable.
2. **Payment.** The delivery fee is quoted for the current subtotal, the coupon discount is shown, and the total
   is estimated. `POST /orders` creates the order on the server before any payment is taken. The order stays unpaid
   until the server confirms a payment reference.

### Payment gateway

Payment is not implemented. `src/services/payments/gateway.ts` defines the boundary:

- `PaymentGateway.pay(session)` resolves only when the provider reports that the customer completed payment.
- A provider registers itself at startup with `registerPaymentGateway(...)`.
- Until a provider is registered, `isPaymentConfigured()` is false. The Place order button is disabled, and
  no order is created.
- After the provider succeeds, the app sends the provider's reference to `POST /orders/:id/payment/confirm`.
  The server verifies it with the provider (usually through a webhook) before marking the order paid.

The client never marks an order as paid, and the mock API refuses confirmation with 501.

To connect a real provider: implement `PaymentGateway` with the provider's SDK or hosted page, call
`registerPaymentGateway` in `main.tsx` when the environment has credentials, and implement the server-side
verification and webhook. No client code outside `services/payments` needs to change.

## Account address book (`src/features/account`)

`/account/addresses` lists, adds and removes saved addresses. Addresses are stored on the server and are never in
localStorage. Checkout reads them through the same query.

## Mock API (`src/mocks`)

- `commerceRules.ts` holds the mock's coupon and delivery rules. The real server owns these rules. The client never
  duplicates them.
- Coupons: `OAK10` (10% up to ₹5,000) and `WELCOME500` (₹500 off orders of ₹10,000 or more).
- Delivery: standard is free at ₹25,000 and above, otherwise ₹499. Express is ₹1,499 and never free. PIN codes that
  start with 9 are not serviceable.

## Tests

Pure logic has tests: listing URL parsing, totals, facet derivation, persistence sanitising, cart reducer, coupon and
shipping rules, and the payment gateway guard. Run them with `npm test`.

## Known gaps

- Load more is not implemented. The listing uses numbered pagination.
- Material is a filter, not a purchase variant. Colour and size are the variants.
- Related products are other products of the same type.
- Popularity, stock levels, compare-at prices and materials are derived mock data.
- Checkout cannot be completed end to end in the mock, by design, because no payment provider is connected.
- Component tests (React Testing Library) are not written for the new UI.
