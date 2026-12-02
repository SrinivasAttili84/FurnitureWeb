# Architecture: OAK & FORM

Status: implemented in Phase 1 to 3 of the plan. Decisions that were open are recorded below
with the default used. Change a default by editing the referenced file.

## 1. Principles

- **Furniture only.** Domain types model furniture: colour and size variants, PIN-code delivery,
  lift and floor for delivery, assembly, dimensions and specifications.
- **Feature folders.** Each capability under `src/features/` owns its pages, API calls, hooks,
  schemas and slice. Shared UI lives in `src/components/`.
- **Clear state ownership.** Redux holds client state. TanStack Query holds server data.
  Form input stays in React Hook Form. Listing filters live in the URL.
- **No hard-coded strings or paths.** Copy is in `constants/strings/en.ts`. Paths are built by
  `constants/routes.ts`. Query keys come from `constants/queryKeys.ts`.
- **Money in paise.** Amounts are integers in minor units. `lib/format.ts` converts to INR for display.

## 2. State ownership

| Data | Owner | File |
|---|---|---|
| Cart lines | Redux, persisted | `features/cart/cartSlice.ts` |
| Wishlist | Redux, persisted | `features/wishlist/wishlistSlice.ts` |
| Auth session (token in memory, user) | Redux, not persisted | `features/auth/authSlice.ts` |
| Checkout draft (address, delivery) | Redux, not persisted | `features/checkout/checkoutSlice.ts` |
| UI (mobile menu) | Redux | `store/slices/uiSlice.ts` |
| Products, product detail, delivery check, orders | TanStack Query | `features/*/hooks.ts` |
| Forms | React Hook Form and Zod | `features/*/schemas.ts` |
| Filters and sort | URL search params | `features/catalog/pages/` |

**Cart authority.** Redux stores cart display snapshots. The server re-prices every order.
The mock API in `mocks/handlers.ts` does the same, so client prices are never trusted.

## 3. Routing

`app/router.tsx` declares every route. Pages load with `lazy`, so each feature is a separate chunk.
`RequireAuth` guards checkout and account routes. It waits for the session restore before deciding.

## 4. HTTP and errors

- `services/http/axiosClient.ts`: base URL and timeout from config, bearer token attached on each request,
  and one refresh attempt on 401 (single-flight).
- Every failure becomes an `ApiError` (`status`, `code`, `message`). Components never see raw Axios errors.
- Client errors (4xx) are not retried. TanStack Query errors and 5xx responses are logged through `services/logger.ts`.
- Render errors are caught by `ErrorBoundary`. Route errors use `RouteErrorPage`.

## 5. Theme and design

- `theme/tokens.css` holds colours, spacing, radii, shadows, layout and motion variables. The component catalogue and usage rules are in `docs/design-system.md`.
- `theme/typography.css` sets the type scale. Headings use a serif display face.
- Fonts are self-hosted through Fontsource (`theme/fonts.css`).
- Breakpoints (desktop-first, `max-width`): 1200 (layout), 992 (tablet), 768 (mobile nav), 480 (single column).
- Palette values are the brand's exact hex codes. Derived text and hover colours are listed in `docs/design-system.md`; confirm them with the brand before launch.

## 6. Open decisions and defaults used

| Topic | Default used | Where to change |
|---|---|---|
| Backend | None yet. MSW mock API with the same contract | `VITE_USE_MOCKS`, `mocks/handlers.ts` |
| Market | India (INR, en-IN, PIN codes, mobile numbers) | `config/app.config.ts`, `lib/validation.ts` |
| Payment gateway | Mock. Method selection only | `features/checkout/pages/PaymentPage.tsx` |
| Auth | Email and password. Token in memory, refresh via cookie | `features/auth/` |
| OTP sign-in | Not built | Add to `features/auth/` |
| Guest checkout | Not supported. Checkout requires sign-in | `app/router.tsx` |
| Cart sync for signed-in users | Local only. Merge on login is not built | `features/cart/` |
| Styling | CSS Modules and variables | `theme/`, `*.module.css` |
| Lint | oxlint plus `tsc`. ESLint not added | `.oxlintrc.json` |
| Tests | Vitest and Testing Library, unit level | `*.test.ts` |

## 7. Not yet built

- Price and seating filters on listing pages (only sort and in-stock are built).
- Account addresses, profile and order-detail pages (routes are in `constants/routes.ts`).
- Real payment gateway integration.
- Mobile-specific designs (the mockups are desktop only).
- Component and end-to-end tests beyond the unit tests.
- Real product photography. The app currently uses SVG placeholders in `public/images/`.
