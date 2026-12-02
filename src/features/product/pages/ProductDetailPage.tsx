import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { useAppDispatch } from '@/app/hooks'
import { addItem } from '@/features/cart/cartSlice'
import { useProduct, useProducts } from '@/features/catalog/hooks'
import { NAVIGATION, PRODUCT_TYPE_LABELS } from '@/constants/navigation'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { formatPrice } from '@/lib/format'
import { savingPercent } from '@/lib/product'
import { isApiError } from '@/services/http/ApiError'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ProductRail, RailControls } from '@/components/product/ProductRail'
import { Disclosure } from '@/components/ui/Disclosure'
import { Modal } from '@/components/ui/Modal'
import { Spinner } from '@/components/ui/Spinner'
import { ErrorState } from '@/components/feedback/ErrorState'
import { ProductGallery } from '@/components/product/ProductGallery'
import { WishlistButton } from '@/components/product/WishlistButton'
import { toProductSummary } from '@/components/product/toProductSummary'
import { appConfig } from '@/config/app.config'
import type { Product } from '@/types/domain'
import { OptionGroup } from '../components/OptionGroup'
import { PinCodeCheck } from '../components/PinCodeCheck'
import styles from './ProductDetailPage.module.css'

export function ProductDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const product = useProduct(slug)

  if (product.isPending) {
    return (
      <Container className={styles.center}>
        <Spinner />
      </Container>
    )
  }

  if (product.isError) {
    if (isApiError(product.error) && product.error.status === 404) {
      return <ErrorState title={strings.errors.notFoundTitle} message={strings.product.notFound} />
    }
    return <ErrorState onRetry={() => void product.refetch()} />
  }

  if (!product.data) return <Navigate to={ROUTES.home} replace />

  return (
    <ProductView
      key={product.data.id}
      product={product.data}
      onAddToCart={(payload) => dispatch(addItem(payload))}
      onBuyNow={(payload) => {
        dispatch(addItem(payload))
        navigate(ROUTES.checkout.address)
      }}
    />
  )
}

type CartInput = ReturnType<typeof buildCartInput>

function buildCartInput(
  product: Product,
  colour: Product['colours'][number] | undefined,
  size: Product['sizes'][number] | undefined,
  quantity: number,
) {
  return {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: product.image,
    colourId: colour?.id,
    colourLabel: colour?.label,
    sizeId: size?.id,
    sizeLabel: size?.label,
    unitPriceMinor: product.priceMinor + (size?.priceDeltaMinor ?? 0),
    quantity,
  }
}

interface ProductViewProps {
  product: Product
  onAddToCart: (payload: CartInput) => void
  onBuyNow: (payload: CartInput) => void
}

function ProductView({ product, onAddToCart, onBuyNow }: ProductViewProps) {
  const [colourId, setColourId] = useState(product.colours[0]?.id ?? '')
  const [sizeId, setSizeId] = useState(product.sizes[0]?.id ?? '')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [deliveryOpen, setDeliveryOpen] = useState(false)

  useEffect(() => {
    if (!added) return
    const timer = window.setTimeout(() => setAdded(false), 2500)
    return () => window.clearTimeout(timer)
  }, [added])

  const colour = product.colours.find((item) => item.id === colourId)
  const size = product.sizes.find((item) => item.id === sizeId)
  const input = buildCartInput(product, colour, size, quantity)
  const images = product.images.length ? product.images : [product.image]
  const room = NAVIGATION[product.category]
  const typeLabel = PRODUCT_TYPE_LABELS[product.productType]

  return (
    <Container>
      <nav aria-label={strings.nav.breadcrumb} className={styles.breadcrumb}>
        <ol>
          <li>
            <Link to={ROUTES.home}>{strings.common.home}</Link>
          </li>
          <li>
            <Link to={ROUTES.browse(product.category)}>{room.label}</Link>
          </li>
          <li>
            <Link to={`${ROUTES.browse(product.category)}?type=${product.productType}`}>{typeLabel}</Link>
          </li>
          <li>
            <span aria-current="page">{product.name}</span>
          </li>
        </ol>
      </nav>

      <div className={styles.layout}>
        <ProductGallery images={images} alt={product.name} />

        <div className={styles.info}>
          <p className="eyebrow">{`${typeLabel} · ${room.label}`}</p>
          <div className={styles.titleRow}>
            <h1>{product.name}</h1>
            <WishlistButton product={toProductSummary(product)} />
          </div>
          <p className={styles.price}>
            {formatPrice(input.unitPriceMinor)}
            {product.compareAtPriceMinor && (
              <s className={styles.compare}>{formatPrice(product.compareAtPriceMinor)}</s>
            )}
          </p>
          {product.compareAtPriceMinor && (
            <p className={styles.save}>
              {strings.shop.detail.save(savingPercent(product.compareAtPriceMinor, product.priceMinor))}
            </p>
          )}
          <p className={styles.taxNote}>{strings.common.currencyNote}</p>

          <div className={styles.badges}>
            {product.inStock ? (
              <Badge tone="success">{strings.product.inStock}</Badge>
            ) : (
              <Badge tone="danger">{strings.product.outOfStock}</Badge>
            )}
            {product.inStock && product.stockStatus === 'low_stock' && product.stockOnHand !== undefined && (
              <Badge tone="neutral">{strings.shop.detail.lowStock(product.stockOnHand)}</Badge>
            )}
            {product.assemblyRequired && <Badge tone="neutral">{strings.product.assemblyRequired}</Badge>}
          </div>

          {product.colours.length > 0 && (
            <OptionGroup
              label={strings.product.colour}
              variant="swatch"
              options={product.colours}
              selectedId={colourId}
              onSelect={setColourId}
            />
          )}

          {product.sizes.length > 0 && (
            <OptionGroup
              label={strings.product.size}
              options={product.sizes}
              selectedId={sizeId}
              onSelect={setSizeId}
            />
          )}

          <div className={styles.quantityRow}>
            <span className={styles.label} id="qty-label">
              {strings.product.quantity}
            </span>
            <div className={styles.stepper} role="group" aria-labelledby="qty-label">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
              >
                −
              </button>
              <output aria-live="polite">{quantity}</output>
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.min(appConfig.cartMaxQuantity, value + 1))}
                aria-label="Increase quantity"
                disabled={quantity >= appConfig.cartMaxQuantity}
              >
                +
              </button>
            </div>
          </div>

          <div className={styles.actions}>
            <Button
              size="lg"
              fullWidth
              disabled={!product.inStock}
              onClick={() => {
                onAddToCart(input)
                setAdded(true)
              }}
            >
              {strings.product.addToCart}
            </Button>
            <Button variant="secondary" size="lg" fullWidth disabled={!product.inStock} onClick={() => onBuyNow(input)}>
              {strings.product.buyNow}
            </Button>
          </div>
          {added && (
            <p role="status" className={styles.added}>
              {strings.product.addedToCart}
            </p>
          )}

          <PinCodeCheck subtotalMinor={input.unitPriceMinor * quantity} />

          <Button variant="tertiary" size="sm" className={styles.deliveryLink} onClick={() => setDeliveryOpen(true)}>
            {strings.product.deliveryInfo}
          </Button>
          <Modal open={deliveryOpen} onClose={() => setDeliveryOpen(false)} title={strings.product.deliveryInfo}>
            <p className={styles.modalBody}>{strings.product.deliveryInfoBody}</p>
          </Modal>

          {product.specs.Dimensions && (
            <p className={styles.dimensions}>
              <span>{strings.product.dimensions}</span> {product.specs.Dimensions}
            </p>
          )}

          <div className={styles.details}>
            <Disclosure summary={strings.product.specifications} defaultOpen>
              <dl className={styles.specs}>
                {Object.entries(product.specs).map(([name, value]) => (
                  <div key={name} className={styles.specRow}>
                    <dt>{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </Disclosure>
            <Disclosure summary={strings.product.details}>
              <p className={styles.description}>{product.description}</p>
            </Disclosure>
          </div>
        </div>
      </div>
      <RelatedProducts product={product} />
    </Container>
  )
}

/** Other pieces of the same type. Excludes the current product and shows at most four. */
function RelatedProducts({ product }: { product: Product }) {
  const trackRef = useRef<HTMLUListElement>(null)
  const related = useProducts({ productType: product.productType, pageSize: 5 })
  const items = (related.data?.items ?? []).filter((item) => item.id !== product.id).slice(0, 4)
  if (related.isPending || items.length === 0) return null

  return (
    <section className={styles.related} aria-labelledby="related-title">
      <SectionHeader title={strings.catalogue.relatedTitle} action={<RailControls trackRef={trackRef} />} />
      <ProductRail products={items} label={strings.catalogue.relatedTitle} trackRef={trackRef} />
    </section>
  )
}
