import type { Product } from '@/types/domain'
import type { ViewMode } from '@/constants/enums'
import { ProductCard } from './ProductCard'
import { ProductListItem } from './ProductListItem'
import styles from './ProductGrid.module.css'

export function ProductGrid({ products, view = 'grid' }: { products: Product[]; view?: ViewMode }) {
  if (view === 'list') {
    return (
      <ul className={styles.list} role="list">
        {products.map((product) => (
          <li key={product.id}>
            <ProductListItem product={product} />
          </li>
        ))}
      </ul>
    )
  }
  return (
    <ul className={styles.grid} role="list">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}
