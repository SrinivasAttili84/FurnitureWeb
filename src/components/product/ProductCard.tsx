import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { NAVIGATION, PRODUCT_TYPE_LABELS } from '@/constants/navigation'
import { formatPrice } from '@/lib/format'
import { isNewArrival, savingPercent } from '@/lib/product'
import { Badge } from '@/components/ui/Badge'
import type { Product } from '@/types/domain'
import { WishlistButton } from './WishlistButton'
import { toProductSummary } from './toProductSummary'
import styles from './ProductCard.module.css'

/**
 * Listing card. The whole image and name link to the product. Stock and novelty use
 * Badge tones, and the wishlist control sits on the image.
 */
export function ProductCard({ product }: { product: Product }) {
  const productPath = ROUTES.product(product.slug)
  const typeLabel = PRODUCT_TYPE_LABELS[product.productType]
  const roomLabel = NAVIGATION[product.category].label
  const isNew = isNewArrival(product.createdAt)
  const percent = product.compareAtPriceMinor ? savingPercent(product.compareAtPriceMinor, product.priceMinor) : 0

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Link to={productPath} tabIndex={-1} aria-hidden="true" className={styles.imageLink}>
          <img src={product.image} alt="" loading="lazy" width={640} height={480} className={!product.inStock ? styles.muted : undefined} />
        </Link>
        <div className={styles.badges}>
          {isNew && product.inStock && <Badge tone="brand">{strings.product.newArrival}</Badge>}
          {!product.inStock && <Badge tone="neutral">{strings.product.outOfStock}</Badge>}
          {product.inStock && product.stockStatus === 'low_stock' && <Badge tone="neutral">{strings.product.lowStock}</Badge>}
        </div>
        <WishlistButton product={toProductSummary(product)} className={styles.wishlist} />
      </div>

      <div className={styles.body}>
        <p className={styles.meta}>
          {typeLabel} · {roomLabel}
        </p>
        <h3 className={styles.name}>
          <Link to={productPath}>{product.name}</Link>
        </h3>
        <p className={styles.price}>
          {formatPrice(product.priceMinor)}
          {product.compareAtPriceMinor && <s className={styles.compare}>{formatPrice(product.compareAtPriceMinor)}</s>}
          {percent > 0 && <span className={styles.save}>{strings.shop.detail.save(percent)}</span>}
        </p>
      </div>
    </article>
  )
}
