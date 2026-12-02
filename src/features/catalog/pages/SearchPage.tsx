import { useSearchParams } from 'react-router'
import { appConfig } from '@/config/app.config'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { useDebounce } from '@/hooks/useDebounce'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProductGrid } from '@/components/product/ProductGrid'
import { ProductGridSkeleton } from '@/components/product/ProductGridSkeleton'
import { ResultsState } from '@/components/feedback/ResultsState'
import { EmptyState } from '@/components/feedback/EmptyState'
import { SearchIcon } from '@/components/ui/icons'
import { useProducts } from '../hooks'

export function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = (searchParams.get('q') ?? '').trim()
  const debouncedQuery = useDebounce(query, 250)

  const products = useProducts({
    query: debouncedQuery || undefined,
    pageSize: appConfig.pageSize,
  })

  if (!query) {
    return (
      <Container>
        <PageHeader title={strings.header.searchButton} breadcrumb={[{ label: strings.common.home, to: ROUTES.home }, { label: strings.header.searchButton }]} />
        <EmptyState title={strings.search.empty} icon={<SearchIcon width={28} height={28} />} />
      </Container>
    )
  }

  const total = products.data?.total ?? 0

  return (
    <Container>
      <PageHeader
        title={strings.search.title(query)}
        description={strings.listing.productsFound(total)}
        breadcrumb={[{ label: strings.common.home, to: ROUTES.home }, { label: strings.header.searchButton }]}
      />

      <ResultsState
        isPending={products.isPending}
        isError={products.isError}
        isEmpty={total === 0}
        emptyTitle={strings.states.emptySearch}
        emptyMessage={strings.states.emptySearchBody}
        emptyIcon={<SearchIcon width={28} height={28} />}
        onRetry={() => void products.refetch()}
        loading={<ProductGridSkeleton count={6} />}
      >
        <ProductGrid products={products.data?.items ?? []} />
      </ResultsState>
    </Container>
  )
}
