import { assetUrl } from '@/lib/assetUrl'
import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeader } from '@/components/ui/SectionHeader'
import styles from './InfoPage.module.css'

const a = strings.about

export function AboutPage() {
  return (
    <Container>
      <PageHeader
        title={a.title}
        eyebrow={a.eyebrow}
        description={a.intro}
        breadcrumb={[{ label: strings.common.home, to: ROUTES.home }, { label: a.eyebrow }]}
      />

      <div className={styles.story}>
        <img src={assetUrl('images/rooms/living.svg')} alt="" width={640} height={480} loading="lazy" className={styles.storyImage} />
        <div className={styles.storyText}>
          <h2 className={styles.sectionTitle}>{a.storyTitle}</h2>
          <p>{a.storyBody}</p>
          <h2 className={styles.sectionTitle}>{a.craftTitle}</h2>
          <p>{a.craftBody}</p>
        </div>
      </div>

      <section className={styles.block} aria-labelledby="values-title">
        <SectionHeader title={a.valuesTitle} />
        <ul className={styles.valuesGrid} role="list">
          {a.values.map((value) => (
            <li key={value.title}>
              <Card tone="muted" padding="lg" className={styles.valueCard}>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p>{value.body}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.showroom} aria-labelledby="showroom-title">
        <div>
          <h2 id="showroom-title" className={styles.sectionTitle}>
            {a.showroomTitle}
          </h2>
          <p>{a.showroomBody}</p>
        </div>
        <div className={styles.showroomActions}>
          <Link to={ROUTES.shop} className={styles.primaryLink}>
            {a.shopCta}
          </Link>
          <Link to={ROUTES.contact} className={styles.secondaryLink}>
            {a.contactCta}
          </Link>
        </div>
      </section>
    </Container>
  )
}
