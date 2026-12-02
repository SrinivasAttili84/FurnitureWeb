import { combineReducers, configureStore } from '@reduxjs/toolkit'
import {
  createTransform,
  type Transform,
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist'
import storage from 'redux-persist/es/storage'
import { STORAGE_KEYS } from '@/constants/storageKeys'
import { authReducer } from '@/features/auth/authSlice'
import { cartReducer, type CartState } from '@/features/cart/cartSlice'
import { sanitiseCartState, sanitiseWishlistState } from '@/features/cart/persistence'
import { checkoutReducer } from '@/features/checkout/checkoutSlice'
import { wishlistReducer } from '@/features/wishlist/wishlistSlice'
import { uiReducer } from '@/store/slices/uiSlice'
import type { ProductSummary } from '@/types/domain'

export type RootState = ReturnType<typeof rootReducerDefinition>

const rootReducerDefinition = combineReducers({
  auth: authReducer,
  cart: cartReducer,
  wishlist: wishlistReducer,
  checkout: checkoutReducer,
  ui: uiReducer,
})

/*
 * Transforms run at the storage boundary, where data is untyped. Each stored record is parsed
 * by a sanitiser before it can reach the store. Redux state types stay strict.
 */
const cartTransform: Transform<any, any> = createTransform(
  (state: CartState) => ({ lines: state.lines, coupon: state.coupon }),
  (stored: unknown) => sanitiseCartState(stored),
  { whitelist: ['cart'] },
)

const wishlistTransform: Transform<any, any> = createTransform(
  (state: { items: ProductSummary[] }) => ({ items: state.items }),
  (stored: unknown) => sanitiseWishlistState(stored),
  { whitelist: ['wishlist'] },
)

/**
 * Only the cart and wishlist survive reloads. Auth, checkout drafts (which hold addresses) and UI
 * state are never written to storage. Version 2 replaces the earlier wishlist shape.
 */
const persistedReducer = persistReducer<RootState>(
  {
    key: STORAGE_KEYS.persistRoot,
    version: 2,
    storage,
    whitelist: ['cart', 'wishlist'],
    transforms: [cartTransform, wishlistTransform],
  },
  rootReducerDefinition,
)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

export const persistor = persistStore(store)

export type AppDispatch = typeof store.dispatch
