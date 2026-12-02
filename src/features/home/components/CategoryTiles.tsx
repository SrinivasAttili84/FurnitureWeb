import { Link } from 'react-router'
import type { RoomCategory } from '@/constants/enums'
import { NAVIGATION } from '@/constants/navigation'
import { ROUTES } from '@/constants/routes'
import styles from './CategoryTiles.module.css'

/** Room tiles with photos, each linking to its listing. Pass the rooms to show, in order. */
export function CategoryTiles({ rooms }: { rooms: readonly RoomCategory[] }) {
  return (
    <ul className={styles.grid} role="list">
      {rooms.map((room) => {
        const config = NAVIGATION[room]
        return (
          <li key={room}>
            <Link to={ROUTES.browse(room)} className={styles.tile}>
              <img src={config.menuImage ?? config.featureImage} alt="" width={640} height={480} loading="lazy" />
              <span className={styles.label}>{config.label}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
