import { Navigate, Outlet, useLocation } from 'react-router'
import { useAppSelector } from '@/app/hooks'
import { ROUTES } from '@/constants/routes'
import { Spinner } from '@/components/ui/Spinner'
import styles from './RootLayout.module.css'

/** Guards authenticated routes. Waits for the session restore to finish before deciding. */
export function RequireAuth() {
  const status = useAppSelector((state) => state.auth.status)
  const location = useLocation()

  if (status === 'idle') {
    return (
      <div className={styles.center}>
        <Spinner />
      </div>
    )
  }

  if (status === 'anonymous') {
    return <Navigate to={ROUTES.login} replace state={{ from: location.pathname + location.search }} />
  }

  return <Outlet />
}
