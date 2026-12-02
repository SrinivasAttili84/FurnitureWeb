import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import { appConfig } from '@/config/app.config'
import { COLLECTIONS, PRICE_RANGES, type CollectionSlug } from '@/constants/catalog'
import { NAVIGATION, PRODUCT_TYPE_LABELS, type ProductType } from '@/constants/navigation'
import { ROOM_CATEGORIES, type RoomCategory } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { PageHeader } from '@/components/ui/PageHeader'
import { Pagination } from '@/components/ui/Pagination'
import { ProductGrid } from '@/components/product/ProductGrid'
import { ProductGridSkeleton } from '@/components/product/ProductGridSkeleton'
import { ResultsState } from '@/components/feedback/ResultsState'
import type { ProductListParams } from '@/types/domain'
import { useProducts } from '../hooks'
import { parseListingState } from '../listingParams'
import { FilterChips, type FilterChip } from './FilterChips'
import { ListingControls } from './ListingControls'
import styles from './Catalogue.module.css'

export type CatalogueScope =
  | { kind: 'all' }
  | { kind: 'room'; room: RoomCategory }
  | { kind: 'collection'; slug: CollectionSlug }

/** Product types that a scope offers. Shop-all offers rooms instead, so it returns no types. */
function typesFor(scope: CatalogueScope): readonly ProductType[] {
  if (scope.kind === 'collection') return COLLECTIONS[scope.slug].types
  if (scope.kind === 'room') return NAVIGATION[scope.room].groups.flatMap((group) => group.types)
  return []
}

/**
 * One listing component for Shop all, room pages and collections. State lives in the URL
 * (sort, view, price, stock, material, colour, room, type, page) so every view can be linked and restored.
 */
export function Catalogue({ scope }: { scope: CatalogueScope }) {
  const [searchParams, setSearchParams] = useSearchParams()

  const listing = parseListingState(searchParams)
  const { page } = listing

  const scopeTypes = typesFor(scope)
  const typeParam = searchParams.get('type')
  const productType =
    typeParam && (scopeTypes as readonly string[]).includes(typeParam) ? (typeParam as ProductType) : undefined
  const range = PRICE_RANGES.find((item) => item.id === listing.priceId)
  // Room is a filter only on Shop all. Room pages and collections already fix it.
  const roomFilter = scope.kind === 'all' ? listing.room : undefined

  const params: ProductListParams = {
    category: scope.kind === 'room' ? scope.room : roomFilter,
    productType,
    productTypes: !productType && scope.kind === 'collection' ? COLLECTIONS[scope.slug].types : undefined,
    materials: listing.materials,
    colourFamilies: listing.colourFamilies,
    sort: listing.sort,
    inStockOnly: listing.inStockOnly || undefined,
    minPriceMinor: range?.minMinor,
    maxPriceMinor: range?.maxMinor,
    page,
    pageSize: appConfig.pageSize,
  }
  const products = useProducts(params)

  const updateParams = useCallback(
    (changes: Record<string, string | null>) => {
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous)
        for (const [key, value] of Object.entries(changes)) {
          if (value === null) next.delete(key)
          else next.set(key, value)
        }
        // Any filter or sort change starts again from the first page. View and page changes keep it.
        if (!('page' in changes) && !('view' in changes)) next.delete('page')
        return next
      })
    },
    [setSearchParams],
  )

  const total = products.data?.total ?? 0
  const pageCount = Math.max(1, Math.ceil(total / appConfig.pageSize))

  const { title, eyebrow, description, crumbs } = headingFor(scope, productType)

  const chips: FilterChip[] = (() => {
    if (scope.kind === 'all') {
      return ROOM_CATEGORIES.map((room) => ({
        id: room,
        label: NAVIGATION[room].label,
        to: ROUTES.browse(room),
        active: false,
      }))
    }
    const base = scope.kind === 'room' ? ROUTES.browse(scope.room) : ROUTES.collection(scope.slug)
    return [
      { id: 'all', label: strings.nav.allTypes, to: base, active: !productType },
      ...scopeTypes.map((type) => ({
        id: type,
        label: PRODUCT_TYPE_LABELS[type],
        to: `${base}?type=${type}`,
        active: productType === type,
      })),
    ]
  })()

  return (
    <div className={styles.page}>
      <PageHeader title={title} eyebrow={eyebrow} description={description} breadcrumb={crumbs} />

      <FilterChips label={scope.kind === 'all' ? strings.catalogue.showRooms : strings.nav.allTypes} chips={chips} />

      <ListingControls
        total={total}
        state={listing}
        showRoomFilter={scope.kind === 'all'}
        onUpdate={updateParams}
        onClear={() => updateParams({ price: null, stock: null, material: null, colour: null, room: null })}
      />

      <ResultsState
        isPending={products.isPending}
        isError={products.isError}
        isEmpty={total === 0}
        emptyTitle={strings.states.emptyCatalogue}
        emptyMessage={strings.states.emptyCatalogueBody}
        onRetry={() => void products.refetch()}
        loading={<ProductGridSkeleton count={6} />}
      >
        <ProductGrid products={products.data?.items ?? []} view={listing.view} />
        <Pagination page={page} pageCount={pageCount} onPageChange={(next) => updateParams({ page: String(next) })} />
      </ResultsState>
    </div>
  )
}

function headingFor(scope: CatalogueScope, productType: ProductType | undefined) {
  if (scope.kind === 'all') {
    return {
      title: strings.catalogue.shopAllTitle,
      eyebrow: undefined,
      description: strings.catalogue.shopAllIntro,
      crumbs: [{ label: strings.common.home, to: ROUTES.home }, { label: strings.catalogue.shopAllTitle }],
    }
  }
  if (scope.kind === 'collection') {
    const collection = COLLECTIONS[scope.slug]
    return {
      title: collection.title,
      eyebrow: strings.sections.collectionsEyebrow,
      description: collection.description,
      crumbs: [
        { label: strings.common.home, to: ROUTES.home },
        { label: strings.catalogue.shopAllTitle, to: ROUTES.shop },
        { label: collection.title },
      ],
    }
  }
  const room = NAVIGATION[scope.room]
  const crumbs = [
    { label: strings.common.home, to: ROUTES.home },
    { label: room.title, to: productType ? ROUTES.browse(scope.room) : undefined },
    ...(productType ? [{ label: PRODUCT_TYPE_LABELS[productType] }] : []),
  ]
  return {
    title: productType ? PRODUCT_TYPE_LABELS[productType] : room.title,
    eyebrow: productType ? room.title : undefined,
    description: undefined,
    crumbs: crumbs.map((item, index) => (index === crumbs.length - 1 ? { label: item.label } : item)),
  }
}
