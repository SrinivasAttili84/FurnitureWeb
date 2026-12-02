import { Component, type ErrorInfo, type ReactNode } from 'react'
import { logger } from '@/services/logger'
import { ErrorState } from './ErrorState'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

/** Catches render errors below it and logs them. Wrap the app root and risky subtrees. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    logger.error('Render error', { message: error.message, stack: info.componentStack })
  }

  render() {
    return this.state.hasError ? <ErrorState /> : this.props.children
  }
}
