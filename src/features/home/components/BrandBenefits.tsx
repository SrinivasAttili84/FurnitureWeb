import { strings } from '@/constants/strings/en'
import { CheckIcon } from '@/components/ui/icons'
import { SectionHeader } from '@/components/ui/SectionHeader'
import styles from './BrandBenefits.module.css'

export function BrandBenefits() {
  return (
    <section aria-labelledby="benefits-title">
      <SectionHeader title={strings.sections.benefitsTitle} />
      <ul className={styles.grid} role="list">
        {strings.benefits.map((benefit) => (
          <li key={benefit.title} className={styles.item}>
            <span className={styles.icon} aria-hidden="true">
              <CheckIcon width={18} height={18} />
            </span>
            <h3 className={styles.title}>{benefit.title}</h3>
            <p className={styles.body}>{benefit.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
