import { strings } from '@/constants/strings/en'
import { SectionHeader } from '@/components/ui/SectionHeader'
import styles from './Testimonials.module.css'

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title">
      <SectionHeader eyebrow={strings.sections.testimonialsEyebrow} title={strings.sections.testimonialsTitle} />
      <ul className={styles.grid} role="list">
        {strings.testimonials.map((item) => (
          <li key={item.name}>
            <figure className={styles.card}>
              <blockquote className={styles.quote}>{item.quote}</blockquote>
              <figcaption className={styles.author}>
                <span className={styles.name}>{item.name}</span>
                <span className={styles.city}>{item.city}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
