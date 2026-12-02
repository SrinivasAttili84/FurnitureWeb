# OAK & FORM design system

The visual language for the storefront: a premium furniture showroom feel, minimal and calm.
Everything here is implemented in `src/theme` (tokens and type) and `src/components` (components).
Components consume CSS variables only. Raw colour, spacing or font values are not allowed in component CSS.

## 1. Colour

### Brand palette (source values)

| Token | Hex | Role |
|---|---|---|
| `--palette-forest` | `#35483B` | Primary actions, dark surfaces, footer |
| `--palette-walnut` | `#B18A61` | Decorative accent, focus ring |
| `--palette-sand` | `#E9E0D2` | Tags, subtle fills |
| `--palette-ivory` | `#F8F5EF` | Muted surfaces, hero background |
| `--palette-charcoal` | `#292B29` | Body and heading text |
| `--palette-white` | `#FFFFFF` | Page background |

Derived values, chosen for contrast. They are not in the brief and should be confirmed with the brand:

| Token | Hex | Why |
|---|---|---|
| `--palette-forest-deep` | `#2A3A2F` | Hover state for forest fills |
| `--palette-walnut-ink` | `#7F5F3A` | Walnut used as text, because `#B18A61` alone fails text contrast on white |
| `--palette-stone` | `#5E615E` | Muted body text |
| `--palette-mist` | `#7A7C79` | Faint text, placeholders, dividers in icons |

### Semantic tokens

Components use these names. Changing a palette value flows through automatically.

| Group | Tokens |
|---|---|
| Surfaces | `--color-bg` (white), `--color-surface` (white), `--color-surface-muted` (ivory), `--color-surface-sand`, `--color-surface-inverse` (forest) |
| Text | `--color-text`, `--color-text-muted`, `--color-text-faint`, `--color-heading`, `--color-text-inverse`, `--color-text-inverse-muted` |
| Borders | `--color-border`, `--color-border-strong`, `--color-divider-inverse` |
| Actions | `--color-primary`, `--color-primary-hover`, `--color-on-primary`, `--color-accent`, `--color-accent-decorative`, `--color-focus`, `--color-focus-ring` |
| Status | `--color-success` / `-soft`, `--color-warning` / `-soft`, `--color-danger` / `-soft` |
| Overlay | `--color-scrim` |

Status colours are used only for meaning (stock, errors, confirmations). Decorative use of walnut and sand is preferred for everything else.

## 2. Typography

- **Display (headings):** Playfair Display Variable, `--font-display`.
- **Body and UI:** Inter Variable, `--font-sans`. Chosen over DM Sans for its legibility at small sizes in forms and tables.
- Both are self-hosted through Fontsource (`src/theme/fonts.css`), so there is no third-party request at runtime.

Scale (`--text-*`, desktop values; tablet and mobile step down at 992 and 768):

| Token | Size | Typical use |
|---|---|---|
| `--text-xs` | 12px | Captions, breadcrumbs, tax notes |
| `--text-sm` | 14px | Metadata, form labels, helper text |
| `--text-base` | 16px | Body copy |
| `--text-md` | 18px | Lead paragraphs, room labels |
| `--text-lg` | 22px | Card titles, sub-section headings |
| `--text-xl` | 28px | Section titles |
| `--text-2xl` | 40px | Page titles, prices on detail pages |
| `--text-display` | 64px | Hero title only |

Headings: `h1`–`h3` use Playfair; `h4`–`h5` use Inter. The `.eyebrow` class sets the small uppercase label above section titles.

## 3. Spacing, radius, elevation

- **Spacing:** 4px base. `--space-1` (4) to `--space-9` (96). Use the scale for every margin, padding and gap.
- **Section rhythm:** `--section-gap` between page sections.
- **Radius:** `--radius-xs` (2), `--radius-sm` (4, buttons and inputs), `--radius-md` (8, cards and images), `--radius-lg` (12), `--radius-pill` (chips and badges).
- **Elevation:** `--shadow-xs` to `--shadow-lg`. Cards are flat by default. Shadow appears only on hover or for overlays (modals, menus).

## 4. Layout

- Desktop-first. Breakpoints use `max-width` media queries: **1200** (layout reflow), **992** (tablet: navigation and grids collapse), **768** (mobile navigation, single-column forms), **480** (single column, full-width actions).
- `Container` caps width at `--container-max` (1280px) with `--container-padding` on each side.
- Header height is `--header-height` (utility bar plus main bar). Sticky elements offset by it.

## 5. Motion and z-index

- Durations: `--duration-fast` (150ms) for hover and focus, `--duration-base` (220ms) for menus and drawers. Easing: `--ease-standard`.
- There are no decorative animations. Everything respects `prefers-reduced-motion` through the global override in `global.css`.
- Layers: `--z-sticky` (30), `--z-header` (40), `--z-menu` (45), `--z-modal` (80).

## 6. Components

### Primitives (`src/components/ui`)

| Component | Notes |
|---|---|
| `Button` | Variants: `primary` (one per view), `secondary`, `tertiary`, `ghost`. Sizes `sm`, `md`, `lg`. `fullWidth`, `loading`. |
| `Card` | Tones `default`, `muted`, `outlined`, `inverse`. Padding scale. `interactive` adds a hover lift for links. |
| `Badge` | Tones `neutral` (categories), `brand` (new), `accent` (highlights), `success`, `warning`, `danger`. |
| `Modal` | Native `<dialog>`: focus trap, Escape closes, backdrop click closes. Variants `centre` and `drawer`. |
| `Disclosure` | Native `<details>` accordion. Works without JavaScript. `defaultOpen` option. |
| `Skeleton` | Static placeholder block. No shimmer, to keep motion minimal. |
| `SectionHeader` | Optional eyebrow, title, and right-aligned action. |
| `Input`, `Select`, `Textarea` | Labelled fields with error text. Share `Field.module.css`. |
| `RadioCard` | Selectable option card for delivery and payment choices. |
| `Container` | Page width and padding. |
| `Spinner` | Used for in-place waits. Prefer skeletons for lists. |
| `Breadcrumb` | `<nav aria-label>` with `aria-current="page"` on the last item. |
| `PageHeader` | Breadcrumb, eyebrow, page title, and description for every non-home page. |
| `Pagination` | Previous and next with a live page status. Hidden when there is one page. |
| `icons` | One shared set of line icons (`icons.tsx`). |

### Product (`src/components/product`)

| Component | Notes |
|---|---|
| `ProductCard` | Media, badges (New, Out of stock), wishlist button, "Type · Room" meta, Playfair name, price. |
| `ProductGrid` | 3 columns on desktop, 2 on tablet, 1 on mobile. |
| `ProductGridSkeleton` | Same geometry as `ProductGrid`, so loading does not shift layout. |
| `ProductGallery` | Main image with previous and next controls, counter, arrow-key navigation, thumbnail strip. |
| `WishlistButton` | Toggle with `aria-pressed`. |
| `ProductRail` | Horizontal row of product cards with previous and next controls. Scroll-snap on touch. |

### Navigation and chrome (`src/components/layout`)

| Component | Notes |
|---|---|
| `SiteHeader` | Utility bar (sign-in, delivery note), brand wordmark, search, account, wishlist and cart with count badges. |
| `MainNav` | One item per room. Hover or focus opens `MegaMenu`. Desktop only (above 992px). Escape closes. |
| `MegaMenu` | Product types grouped per room, with a feature image card. Links to `?type=`. |
| `MobileNav` | Modal drawer. One `Disclosure` per room, plus account links. |
| `SearchBar` | Search input with label and submit. |
| `SiteFooter` | Forest background. Shop, Company, Account and Service columns, then a bottom bar. |
| `AnnouncementBar` | Promotional strip above the header. Dismissible for the visit. |

### Feedback (`src/components/feedback`)

| Component | Notes |
|---|---|
| `ResultsState` | Chooses one of loading, error, empty, or content, in that order. |
| `EmptyState` | Icon, title, message, and optional action. Says what happened and what to do next. |
| `ErrorState` | `role="alert"`. Retry, and a route back to the store. |
| `ErrorBoundary` | Wraps the outlet so a page crash keeps the header and footer. |

### Catalogue and home (`src/features/catalog`, `src/features/home`)

| Component | Notes |
|---|---|
| `Catalogue` | Shared listing for Shop all, rooms and collections. State lives in the URL. |
| `FilterChips` | Real links for narrowing a listing, so filters are shareable. |
| `ListingControls` | Result count, price range, stock filter, sort. |
| `CategoryTiles`, `CollectionCards` | Room tiles and collection cards on the home page. |
| `PromoBanner`, `Testimonials`, `BrandBenefits` | Home page marketing sections. |
| `NewsletterForm` | React Hook Form with Zod. Posts to the newsletter endpoint and reports status in a live region. |

## 7. Loading, empty and error patterns

- **Loading:** Use `ProductGridSkeleton` for product lists and `Skeleton` for detail blocks. Use `Spinner` only for small in-place waits, such as a PIN code check. Pass the skeleton through the `loading` prop of `ResultsState`.
- **Empty:** Use `EmptyState` with a specific title and a next step. Examples: an empty catalogue suggests another room; an empty search suggests a broader term; an empty cart links to shopping.
- **Error:** Use `ErrorState` with a retry action. A 404 on a product uses the not-found copy and a link to the home page.

## 8. Accessibility

- Skip link to `#main` is the first focusable element.
- Focus is always visible: 2px walnut outline (`--color-focus`) on `:focus-visible`.
- Text contrast: charcoal on white and ivory meets AA. Walnut is used as text only in `--palette-walnut-ink`.
- Modals and disclosures use native elements, which provide focus management and keyboard support.
- Interactive images have text alternatives. Decorative images use `alt=""`.
- Breadcrumbs use `<nav aria-label>` with `aria-current="page"`. Type filters expose the active type with `aria-current`.
- Price and stock are announced as text, not colour alone: stock state uses a labelled badge.

## 9. Rules for contributors

1. Use tokens. Do not add raw hex, px spacing, or font sizes to component CSS. Add a token in `tokens.css` or `typography.css` first.
2. Keep existing token names. They are the public API for every CSS module.
3. Put copy in `src/constants/strings/en.ts`. Components do not hard-code user-facing text.
4. One primary button per view.
5. Add motion only for state feedback, and keep it under 220ms.
6. Check the page at 1280, 992, 768 and 375px before merging.

## 10. Verification status

- Token audit (every `var(--…)` is defined), CSS class audit (every `styles.x` exists), alias import audit, and string key audit all pass.
- TypeScript passes except for errors caused by packages not yet installed in the authoring environment. Run `npm run typecheck` after `npm install`.
- Visual review in a browser has not been done yet. Review the home, listing, product, cart and checkout pages before launch.
