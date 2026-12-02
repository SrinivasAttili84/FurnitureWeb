import { useState } from 'react'
import { NavLink } from 'react-router'
import { ROOM_CATEGORIES, type RoomCategory } from '@/constants/enums'
import { NAVIGATION } from '@/constants/navigation'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { MegaMenu } from './MegaMenu'
import styles from './MainNav.module.css'

/**
 * Desktop primary navigation. Each room opens its mega menu on hover or keyboard focus.
 * Escape or leaving the navigation closes it.
 */
export function MainNav() {
  const [openRoom, setOpenRoom] = useState<RoomCategory | null>(null)

  return (
    <nav
      aria-label={strings.nav.mainLabel}
      className={styles.nav}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpenRoom(null)
      }}
      onMouseLeave={() => setOpenRoom(null)}
    >
      <ul className={styles.list} role="list">
        {ROOM_CATEGORIES.map((room) => {
          const isOpen = openRoom === room
          const menuId = `mega-${room}`
          return (
            <li
              key={room}
              className={styles.item}
              onMouseEnter={() => setOpenRoom(room)}
              onFocus={() => setOpenRoom(room)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenRoom(null)
              }}
            >
              <NavLink
                to={ROUTES.browse(room)}
                className={styles.link}
                aria-expanded={isOpen}
                aria-controls={menuId}
              >
                {NAVIGATION[room].label}
              </NavLink>
              {isOpen && <MegaMenu category={room} id={menuId} onNavigate={() => setOpenRoom(null)} />}
            </li>
          )
        })}
        <li className={styles.item}>
          <NavLink to={ROUTES.shop} className={styles.link}>
            {strings.catalogue.shopAllTitle}
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}
