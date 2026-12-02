import { assetUrl } from '@/lib/assetUrl'
import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import styles from './PromoBanner.module.css'

/** Promotional band: headline and link on the left, a dining photo on the right. */
export function PromoBanner() {
  return (
    <section className={styles.banner} aria-labelledby="promo-title">
      <div className={styles.text}>
        <h2 id="promo-title" className={styles.title}>
          {strings.sections.promoTitle}
        </h2>
        <Link to={ROUTES.shop} className={styles.cta}>
          {strings.sections.promoCta}
        </Link>
      </div>
      <img
        src={assetUrl('assets/products/linden-dining-table.webp')}
        alt=""
        width={1150}
        height={1146}
        loading="lazy"
        className={styles.image}
      />
    </section>
  )
}
