import type {
  ColourFamily,
  DeliveryMethod,
  MaterialFamily,
  OrderStatus,
  PaymentMethod,
  RoomCategory,
  SortOption,
  StockStatus,
} from '@/constants/enums'
import type { ProductType } from '@/constants/navigation'

/** Monetary amounts are integers in paise (1/100 INR) to avoid floating point errors. */
export type MinorUnits = number

export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

export interface ProductOption {
  id: string
  label: string
  /** Hex swatch for colour options. */
  swatch?: string
  /** Extra price in paise for size options. */
  priceDeltaMinor?: MinorUnits
}

export interface Product {
  id: string
  slug: string
  name: string
  category: RoomCategory
  productType: ProductType
  priceMinor: MinorUnits
  /** List price before discount. Present only when the product is discounted. */
  compareAtPriceMinor?: MinorUnits
  image: string
  images: string[]
  description: string
  specs: Record<string, string>
  colours: ProductOption[]
  sizes: ProductOption[]
  materials: MaterialFamily[]
  colourFamilies: ColourFamily[]
  stockStatus: StockStatus
  /** Units left. Present for in-stock products so the UI can show low-stock warnings. */
  stockOnHand?: number
  inStock: boolean
  assemblyRequired: boolean
  createdAt: string
  bestseller: boolean
  trending: boolean
  popularity: number
}

export type ProductSummary = Pick<Product, 'id' | 'slug' | 'name' | 'priceMinor' | 'image' | 'inStock'> & {
  /** True when the product has colour or size options, so it must be configured on its page. */
  hasOptions: boolean
}

export type ProductFeed = 'best-sellers' | 'new-arrivals' | 'trending'

export interface ProductListParams {
  category?: RoomCategory
  productType?: ProductType
  /** Several product types at once, used by collection pages. */
  productTypes?: readonly ProductType[]
  feed?: ProductFeed
  minPriceMinor?: MinorUnits
  maxPriceMinor?: MinorUnits
  materials?: readonly MaterialFamily[]
  colourFamilies?: readonly ColourFamily[]
  query?: string
  sort?: SortOption
  inStockOnly?: boolean
  page?: number
  pageSize?: number
}

export interface Address {
  id: string
  fullName: string
  phone: string
  line1: string
  line2?: string
  city: string
  state: string
  pinCode: string
}

export type AddressInput = Omit<Address, 'id'>

/** Delivery availability and fee for a PIN code and subtotal. The server is the authority. */
export interface PinCodeCheck {
  pinCode: string
  serviceable: boolean
  etaDays?: number
  assemblyAvailable?: boolean
  method?: DeliveryMethod
  feeMinor?: MinorUnits
  freeShippingApplied?: boolean
  freeShippingAboveMinor?: MinorUnits
}

export interface CouponQuote {
  code: string
  label: string
  discountMinor: MinorUnits
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
}

export interface CheckoutPayload {
  address: AddressInput
  delivery: {
    method: DeliveryMethod
    liftAvailable: boolean
    floor: number
    instructions?: string
  }
  paymentMethod: PaymentMethod
  couponCode?: string
  items: { productId: string; colourId?: string; sizeId?: string; quantity: number }[]
}

export interface OrderItem {
  productId: string
  name: string
  image: string
  quantity: number
  unitPriceMinor: MinorUnits
}

export interface Order {
  id: string
  placedAt: string
  status: OrderStatus
  items: OrderItem[]
  subtotalMinor?: MinorUnits
  discountMinor?: MinorUnits
  shippingMinor?: MinorUnits
  couponCode?: string
  totalMinor: MinorUnits
  paymentMethod: PaymentMethod
  address: AddressInput
}
