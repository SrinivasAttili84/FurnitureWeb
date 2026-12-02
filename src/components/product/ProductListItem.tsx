import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { NAVIGATION, PRODUCT_TYPE_LABELS } from '@/constants/navigation'
import { formatPrice } from '@/lib/format'
import { savingPercent } from '@/lib/product'
import { Badge } from '@/components/ui/Badge'
import type { Product } from '@/types/domain'
import { WishlistButton } from './WishlistButton'
import { toProductSummary } from './toProductSummary'
import styles from './ProductListItem.module.css'

/** Horizontal listing row for list view. Carries the same facts as the grid card, with more room for materials. */
export function ProductListItem({ product }: { product: Product }) {
  const productPath = ROUTES.product(product.slug)
  const typeLabel = PRODUCT_TYPE_LABELS[product.productType]
  const roomLabel = NAVIGATION[product.category].label
  const materials = product.materials.map((material) => strings.shop.materials[material]).join(', ')
  const percent = product.compareAtPriceMinor ? savingPercent(product.compareAtPriceMinor, product.priceMinor) : 0

  return (
    <article className={styles.item}>
      <Link to={productPath} tabIndex={-1} aria-hidden="true" className={styles.image}>
        <img src={product.image} alt="" loading="lazy" width={320} height={240} className={!product.inStock ? styles.muted : undefined} />
      </Link>

      <div className={styles.body}>
        <p className={styles.meta}>
          {typeLabel} · {roomLabel}
        </p>
        <h3 className={styles.name}>
          <Link to={productPath}>{product.name}</Link>
        </h3>
        {materials && <p className={styles.materials}>{materials}</p>}
        <p className={styles.summary}>{product.description}</p>
        <div className={styles.badges}>
          {!product.inStock && <Badge tone="neutral">{strings.product.outOfStock}</Badge>}
          {product.stockStatus === 'low_stock' && product.inStock && (
            <Badge tone="neutral">{strings.product.lowStock}</Badge>
          )}
        </div>
      </div>

      <div className={styles.aside}>
        <p className={styles.price}>
          {formatPrice(product.priceMinor)}
          {product.compareAtPriceMinor && (
            <s className={styles.compare}>{formatPrice(product.compareAtPriceMinor)}</s>
          )}
        </p>
        {percent > 0 && <p className={styles.save}>{strings.shop.detail.save(percent)}</p>}
        <WishlistButton product={toProductSummary(product)} />
      </div>
    </article>
  )
}
