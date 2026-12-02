export const ROOM_CATEGORIES = ['living', 'bedroom', 'dining', 'workspace', 'storage'] as const
export type RoomCategory = (typeof ROOM_CATEGORIES)[number]

export const PAYMENT_METHODS = ['upi', 'cards', 'netbanking', 'wallets'] as const
export type PaymentMethod = (typeof PAYMENT_METHODS)[number]

export const DELIVERY_METHODS = ['standard', 'express'] as const
export type DeliveryMethod = (typeof DELIVERY_METHODS)[number]

export const ORDER_STATUSES = ['preparing', 'shipped', 'out_for_delivery', 'delivered'] as const
export type OrderStatus = (typeof ORDER_STATUSES)[number]

export const SORT_OPTIONS = ['featured', 'popular', 'price-asc', 'price-desc', 'newest'] as const
export type SortOption = (typeof SORT_OPTIONS)[number]

/** Material families used as listing filters. Derived from product material text. */
export const MATERIAL_FAMILIES = ['wood', 'engineered', 'metal', 'fabric', 'leather'] as const
export type MaterialFamily = (typeof MATERIAL_FAMILIES)[number]

/** Colour families used as listing filters. Derived from colour option swatches. */
export const COLOUR_FAMILIES = ['neutral', 'warm', 'green', 'deep'] as const
export type ColourFamily = (typeof COLOUR_FAMILIES)[number]

export const STOCK_STATUSES = ['in_stock', 'low_stock', 'out_of_stock'] as const
export type StockStatus = (typeof STOCK_STATUSES)[number]

export const VIEW_MODES = ['grid', 'list'] as const
export type ViewMode = (typeof VIEW_MODES)[number]
