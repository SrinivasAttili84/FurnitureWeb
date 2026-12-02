import { assetUrl } from '@/lib/assetUrl'
import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { Container } from '@/components/ui/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ProductCard } from '@/components/product/ProductCard'
import { ProductGridSkeleton } from '@/components/product/ProductGridSkeleton'
import { ResultsState } from '@/components/feedback/ResultsState'
import { useProducts } from '@/features/catalog/hooks'
import { CategoryTiles } from './components/CategoryTiles'
import { PromoBanner } from './components/PromoBanner'
import styles from './HomePage.module.css'

/** Rooms shown as tiles on the home page, in display order. */
const HOME_ROOMS = ['living', 'bedroom', 'dining', 'workspace'] as const
const FEATURED_SIZE = 3

/** Three best sellers in a row, as in the home design. */
function FeaturedProducts() {
  const query = useProducts({ feed: 'best-sellers', pageSize: FEATURED_SIZE })
  return (
    <ResultsState
      isPending={query.isPending}
      isError={query.isError}
      isEmpty={!query.data?.items.length}
      emptyTitle={strings.states.emptyCatalogue}
      emptyMessage={strings.states.emptyCatalogueBody}
      onRetry={() => void query.refetch()}
      loading={<ProductGridSkeleton count={FEATURED_SIZE} />}
    >
      <ul className={styles.featured} role="list">
        {(query.data?.items ?? []).map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </ResultsState>
  )
}

export function HomePage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <Container className={styles.heroInner}>
          <div className={styles.heroText}>
            <h1 id="hero-title" className={styles.heroTitle}>
              {strings.home.heroTitle}
            </h1>
            <p className={styles.heroBody}>{strings.home.heroBody}</p>
            <div>
              <Link to={ROUTES.shop} className={styles.heroCta}>
                {strings.home.heroCta}
              </Link>
            </div>
          </div>
          <img
            src={assetUrl('assets/banners/home-hero-living.webp')}
            alt=""
            className={styles.heroImage}
            width={426}
            height={230}
          />
        </Container>
      </section>

      <Container className={styles.section}>
        <SectionHeader
          title={strings.home.roomsTitle}
          action={<Link to={ROUTES.shop}>{strings.common.viewAll}</Link>}
        />
        <CategoryTiles rooms={HOME_ROOMS} />
      </Container>

      <Container className={styles.section}>
        <SectionHeader
          title={strings.home.featuredTitle}
          action={<Link to={ROUTES.shop}>{strings.common.viewAll}</Link>}
        />
        <FeaturedProducts />
      </Container>

      <Container className={styles.section}>
        <PromoBanner />
      </Container>
    </>
  )
}
