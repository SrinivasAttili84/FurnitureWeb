# OAK & FORM: Furniture e-commerce web app

Desktop-first furniture storefront built with React 19, TypeScript, and Vite.
See [docs/architecture.md](docs/architecture.md) for the structure and the decisions behind it.

## Stack

| Concern | Choice |
|---|---|
| Build and dev server | Vite 8 |
| UI | React 19, TypeScript (strict) |
| Routing | React Router 7 (data router, lazy routes) |
| Client state | Redux Toolkit, React-Redux, redux-persist (cart and wishlist only) |
| Server state | TanStack Query 5 |
| HTTP | Axios with a normalised `ApiError` and single-flight token refresh |
| Forms | React Hook Form with Zod 4 schemas |
| Styling | CSS Modules and CSS variables (`src/theme`). Playfair Display and Inter, self-hosted. See `docs/design-system.md` |
| Mock API | MSW 2 (dev and tests) |
| Tests | Vitest, Testing Library |
| Lint and format | oxlint, Prettier, `tsc` type checks |

## Getting started

```bash
npm install
npm run msw:init   # once: writes public/mockServiceWorker.js for the mock API
npm run dev        # http://localhost:5173
```

The app runs against the in-memory mock API by default (`VITE_USE_MOCKS=true`).
Sign in with any email and a password of at least 8 characters.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check, then build for production |
| `npm run typecheck` | Type-check app and config without emitting |
| `npm run lint` | Run oxlint |
| `npm run format` / `format:check` | Format or verify with Prettier |
| `npm test` / `npm run test:watch` | Run unit tests |

## Environment

Variables are validated at startup in `src/config/env.ts`. Copy `.env.example` to `.env.local` for overrides.

| Variable | Default | Notes |
|---|---|---|
| `VITE_APP_NAME` | `OAK & FORM` | Brand name shown in the header and footer |
| `VITE_API_BASE_URL` | `/api` | Base URL for the REST API |
| `VITE_USE_MOCKS` | `true` | Set to `false` when the backend is live |

## Project layout

```
src/
  app/          providers, store, router wiring, query client
  routes/       layouts, route guards, error and 404 pages
  features/     one folder per capability (catalog, product, cart, wishlist, checkout, auth, orders, account, home)
  components/   shared UI primitives, layout, product and commerce components
  services/     Axios client, endpoints, logger
  store/        non-feature Redux slices (UI)
  constants/    routes, enums, query keys, storage keys, strings
  theme/        design tokens, typography, fonts, global styles
  config/       validated env and app configuration
  lib/          formatting, validation, class helpers
  mocks/        MSW handlers and furniture fixtures
  types/        shared domain types
```
