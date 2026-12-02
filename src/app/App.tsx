import { useEffect } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router'
import { PersistGate } from 'redux-persist/integration/react'
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary'
import { Spinner } from '@/components/ui/Spinner'
import { restoreSession } from '@/features/auth/session'
import { persistor, store } from './store'
import { queryClient } from './queryClient'
import { router } from './router'
import styles from './App.module.css'

/** Attempts to restore the session once on startup. Single-flight, so StrictMode is safe. */
function SessionBootstrap() {
  useEffect(() => {
    void restoreSession()
  }, [])
  return null
}

export function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <PersistGate loading={<div className={styles.loading}><Spinner /></div>} persistor={persistor}>
          <QueryClientProvider client={queryClient}>
            <SessionBootstrap />
            <RouterProvider router={router} />
          </QueryClientProvider>
        </PersistGate>
      </Provider>
    </ErrorBoundary>
  )
}
