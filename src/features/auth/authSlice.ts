import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { User } from '@/types/domain'

export type AuthStatus = 'idle' | 'authenticated' | 'anonymous'

interface AuthState {
  status: AuthStatus
  user: User | null
  /** Kept in memory only. Never persisted to localStorage. */
  accessToken: string | null
}

const initialState: AuthState = {
  status: 'idle',
  user: null,
  accessToken: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    sessionEstablished(state, action: PayloadAction<{ user: User; accessToken: string }>) {
      state.status = 'authenticated'
      state.user = action.payload.user
      state.accessToken = action.payload.accessToken
    },
    sessionCleared(state) {
      state.status = 'anonymous'
      state.user = null
      state.accessToken = null
    },
  },
})

export const { sessionEstablished, sessionCleared } = authSlice.actions
export const authReducer = authSlice.reducer
