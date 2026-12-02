import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './theme/global.css'
import { App } from './app/App'
import { store } from './app/store'
import { sessionCleared } from './features/auth/authSlice'
import { restoreSession } from './features/auth/session'
import { appConfig } from './config/app.config'
import { configureHttpAuth } from './services/http/axiosClient'
import { BrowserRouter } from 'react-router'

configureHttpAuth({
  getAccessToken: () => store.getState().auth.accessToken,
  refreshAccessToken: restoreSession,
  onSessionExpired: () => store.dispatch(sessionCleared()),
})

async function bootstrap() {
  if (appConfig.mocksEnabled) {
    const { startMockServiceWorker } = await import('./mocks/browser')
    await startMockServiceWorker()
  }

  const container = document.getElementById('root')
  if (!container) throw new Error('Root element #root was not found in index.html')

  createRoot(container).render(
    // <BrowserRouter basename={import.meta.env.BASE_URL}>
  <StrictMode>
      <App />
    </StrictMode>,
// </BrowserRouter>,
    
  )
}

void bootstrap()
