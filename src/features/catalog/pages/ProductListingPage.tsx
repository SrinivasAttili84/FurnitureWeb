import { Navigate, useParams } from 'react-router'
import { COLLECTIONS, type CollectionSlug } from '@/constants/catalog'
import { isRoomCategory } from '@/lib/guards'
import { ROUTES } from '@/constants/routes'
import { Container } from '@/components/ui/Container'
import { Catalogue } from '../components/Catalogue'

const isCollection = (value: string | undefined): value is CollectionSlug =>
  value !== undefined && Object.prototype.hasOwnProperty.call(COLLECTIONS, value)

/** Shop all furniture, across every room. */
export function ShopAllPage() {
  return (
    <Container>
      <Catalogue scope={{ kind: 'all' }} />
    </Container>
  )
}

/** One room, for example /browse/living. */
export function ProductListingPage() {
  const { category } = useParams()
  if (!isRoomCategory(category)) return <Navigate to={ROUTES.shop} replace />
  return (
    <Container>
      <Catalogue scope={{ kind: 'room', room: category }} />
    </Container>
  )
}

/** One curated collection, for example /collections/sofas. */
export function CollectionPage() {
  const { slug } = useParams()
  if (!isCollection(slug)) return <Navigate to={ROUTES.shop} replace />
  return (
    <Container>
      <Catalogue scope={{ kind: 'collection', slug }} />
    </Container>
  )
}
