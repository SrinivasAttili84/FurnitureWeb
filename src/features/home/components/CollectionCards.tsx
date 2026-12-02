import { assetUrl } from '@/lib/assetUrl'
import { Link } from 'react-router'
import { COLLECTIONS } from '@/constants/catalog'
import { ROUTES } from '@/constants/routes'
import styles from './CollectionCards.module.css'

/** Curated collections as cards. Each card shows a representative piece from its first product type. */
export function CollectionCards() {
  return (
    <ul className={styles.grid} role="list">
      {Object.entries(COLLECTIONS).map(([slug, collection]) => (
        <li key={slug}>
          <Link to={ROUTES.collection(slug)} className={styles.card}>
            <span className={styles.media}>
              <img src={assetUrl(`images/types/${collection.types[0]}.svg`)} alt="" width={640} height={480} loading="lazy" />
            </span>
            <span className={styles.body}>
              <span className={styles.title}>{collection.title}</span>
              <span className={styles.description}>{collection.description}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
