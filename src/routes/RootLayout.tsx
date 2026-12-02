import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary'
import { strings } from '@/constants/strings/en'
import styles from './RootLayout.module.css'

export function RootLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <div className={styles.shell}>
      <a href="#main" className={styles.skipLink}>
        {strings.common.skipToContent}
      </a>
      <AnnouncementBar />
      <SiteHeader />
      <main id="main" className={styles.main} tabIndex={-1}>
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      <SiteFooter />
    </div>
  )
}
