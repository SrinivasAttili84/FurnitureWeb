import { Link } from 'react-router'
import { PRODUCT_TYPE_LABELS, NAVIGATION, type ProductType } from '@/constants/navigation'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import type { RoomCategory } from '@/constants/enums'
import { ChevronRightIcon } from '@/components/ui/icons'
import styles from './MegaMenu.module.css'

interface MegaMenuProps {
  category: RoomCategory
  id: string
  onNavigate?: () => void
}

/** Full-width panel below the main navigation: product types grouped by use, plus a feature image. */
export function MegaMenu({ category, id, onNavigate }: MegaMenuProps) {
  const config = NAVIGATION[category]

  return (
    <div id={id} className={styles.panel} role="region" aria-label={config.label}>
      <div className={styles.inner}>
        <div className={styles.groups}>
          {config.groups.map((group) => (
            <section key={group.title} className={styles.group}>
              <h3 className={styles.groupTitle}>{group.title}</h3>
              <ul className={styles.links} role="list">
                {group.types.map((type: ProductType) => (
                  <li key={type}>
                    <Link
                      to={`${ROUTES.browse(category)}?type=${type}`}
                      className={styles.link}
                      onClick={onNavigate}
                    >
                      {PRODUCT_TYPE_LABELS[type]}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <Link to={ROUTES.browse(category)} className={styles.feature} onClick={onNavigate}>
          <img src={config.menuImage ?? config.featureImage} alt="" width={320} height={240} loading="lazy" />
          <span className={styles.featureLabel}>
            {strings.nav.shopAll(config.label)}
            <ChevronRightIcon width={16} height={16} />
          </span>
        </Link>
      </div>
    </div>
  )
}
