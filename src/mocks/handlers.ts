import { delay, http, HttpResponse } from 'msw'
import { env } from '@/config/env'
import { endpoints } from '@/services/api/endpoints'
import { COLOUR_FAMILIES, MATERIAL_FAMILIES, type ColourFamily, type DeliveryMethod, type MaterialFamily } from '@/constants/enums'
import type { Address, CheckoutPayload, Order, Paginated, PinCodeCheck, Product } from '@/types/domain'
import { MOCK_USER, ORDER_SEED, PRODUCTS } from './fixtures'
import { quoteShipping, validateCoupon } from './commerceRules'

/**
 * In-memory mock API with the same paths and response shapes as the real backend, so the
 * app code does not change when VITE_USE_MOCKS=false. Prices, coupons and shipping are
 * computed here, mirroring the rule that the server is the authority for money.
 */
const MOCK_TOKEN = 'mock-access-token'
const base = env.VITE_API_BASE_URL.replace(/\/$/, '')
const url = (path: string) => `${base}${path}`

const DEFAULT_ADDRESS: Address = {
  id: 'addr-home',
  fullName: 'Ananya Rao',
  phone: '9876543210',
  line1: '12 Sample Street',
  city: 'Hyderabad',
  state: 'Telangana',
  pinCode: '500081',
}

const state = {
  sessionActive: false,
  orders: [...ORDER_SEED] as Order[],
  addresses: [DEFAULT_ADDRESS] as Address[],
}

const isAuthorised = (request: Request) =>
  state.sessionActive && request.headers.get('Authorization') === `Bearer ${MOCK_TOKEN}`

const unauthorised = () =>
  HttpResponse.json({ code: 'UNAUTHORISED', message: 'Please sign in to continue.' }, { status: 401 })

const notFound = (message: string) => HttpResponse.json({ code: 'NOT_FOUND', message }, { status: 404 })

const SORTERS: Record<string, (a: Product, b: Product) => number> = {
  'price-asc': (a, b) => a.priceMinor - b.priceMinor,
  'price-desc': (a, b) => b.priceMinor - a.priceMinor,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  popular: (a, b) => b.popularity - a.popularity,
  featured: () => 0,
}

const listParam = <T extends string>(params: URLSearchParams, key: string, allowed: readonly T[]): T[] =>
  (params.get(key)?.split(',') ?? []).filter((value): value is T => (allowed as readonly string[]).includes(value))

function listProducts(params: URLSearchParams): Paginated<Product> {
  const category = params.get('category')
  const productType = params.get('productType')
  const productTypes = params.get('productTypes')?.split(',').filter(Boolean) ?? []
  const materials = listParam<MaterialFamily>(params, 'materials', MATERIAL_FAMILIES)
  const colourFamilies = listParam<ColourFamily>(params, 'colourFamilies', COLOUR_FAMILIES)
  const feed = params.get('feed')
  const query = params.get('query')?.toLowerCase()
  const inStockOnly = params.get('inStockOnly') === 'true'
  const minPrice = Number(params.get('minPriceMinor') ?? 0)
  const maxPriceParam = params.get('maxPriceMinor')
  const maxPrice = maxPriceParam ? Number(maxPriceParam) : Number.POSITIVE_INFINITY
  const sort = params.get('sort') ?? (feed === 'new-arrivals' ? 'newest' : 'featured')
  const page = Number(params.get('page') ?? 1)
  const pageSize = Number(params.get('pageSize') ?? 12)

  const filtered = PRODUCTS.filter((product) => {
    if (category && product.category !== category) return false
    if (productType && product.productType !== productType) return false
    if (productTypes.length && !productTypes.includes(product.productType)) return false
    if (materials.length && !materials.some((material) => product.materials.includes(material))) return false
    if (colourFamilies.length && !colourFamilies.some((family) => product.colourFamilies.includes(family))) return false
    if (feed === 'best-sellers' && !product.bestseller) return false
    if (feed === 'trending' && !product.trending) return false
    if (query && !`${product.name} ${product.category}`.toLowerCase().includes(query)) return false
    if (inStockOnly && !product.inStock) return false
    if (product.priceMinor < minPrice || product.priceMinor > maxPrice) return false
    return true
  })
  const items = [...filtered].sort(SORTERS[sort] ?? SORTERS.featured)

  const start = (page - 1) * pageSize
  return { items: items.slice(start, start + pageSize), total: items.length, page, pageSize }
}

const findProduct = (productId: string) => PRODUCTS.find((item) => item.id === productId)

/** Server-side line pricing. Client-supplied prices are never trusted. */
function priceLines(payload: CheckoutPayload) {
  return payload.items.map((line) => {
    const product = findProduct(line.productId)
    if (!product) throw new Error(`Unknown product ${line.productId}`)
    const size = product.sizes.find((option) => option.id === line.sizeId)
    return {
      productId: product.id,
      name: product.name,
      image: product.image,
      quantity: line.quantity,
      unitPriceMinor: product.priceMinor + (size?.priceDeltaMinor ?? 0),
    }
  })
}

export const handlers = [
  http.post(url(endpoints.auth.login), async ({ request }) => {
    const body = (await request.json()) as { email?: string; password?: string }
    await delay(400)
    if (!body.password || body.password.length < 8) {
      return HttpResponse.json({ code: 'INVALID_CREDENTIALS', message: 'Email or password is incorrect.' }, { status: 401 })
    }
    state.sessionActive = true
    return HttpResponse.json({ user: { ...MOCK_USER, email: body.email ?? MOCK_USER.email }, accessToken: MOCK_TOKEN })
  }),

  http.post(url(endpoints.auth.register), async ({ request }) => {
    const body = (await request.json()) as { name: string; email: string; phone: string }
    await delay(400)
    state.sessionActive = true
    return HttpResponse.json({
      user: { id: 'u-new', name: body.name, email: body.email, phone: body.phone },
      accessToken: MOCK_TOKEN,
    })
  }),

  http.post(url(endpoints.auth.refresh), async () => {
    await delay(150)
    if (!state.sessionActive) {
      return HttpResponse.json({ code: 'SESSION_EXPIRED', message: 'Please sign in again.' }, { status: 401 })
    }
    return HttpResponse.json({ user: MOCK_USER, accessToken: MOCK_TOKEN })
  }),

  http.get(url(endpoints.auth.me), ({ request }) => {
    if (!isAuthorised(request)) return unauthorised()
    return HttpResponse.json(MOCK_USER)
  }),

  http.post(url(endpoints.auth.logout), () => {
    state.sessionActive = false
    return new HttpResponse(null, { status: 204 })
  }),

  http.get(url(endpoints.products.list), async ({ request }) => {
    await delay(250)
    return HttpResponse.json(listProducts(new URL(request.url).searchParams))
  }),

  http.post(url(endpoints.contact.submit), async ({ request }) => {
    const body = (await request.json()) as { name?: string; email?: string; message?: string }
    await delay(500)
    if (!body.name || !body.email || !body.message) {
      return HttpResponse.json({ code: 'VALIDATION', message: 'Please complete the required fields.' }, { status: 422 })
    }
    return HttpResponse.json({ reference: `CU-${Math.floor(1000 + Math.random() * 8999)}` }, { status: 201 })
  }),

  http.post(url(endpoints.newsletter.subscribe), async ({ request }) => {
    const body = (await request.json()) as { email?: string }
    await delay(400)
    if (!body.email?.includes('@')) {
      return HttpResponse.json({ code: 'VALIDATION', message: 'Enter a valid email address.' }, { status: 422 })
    }
    return HttpResponse.json({ subscribed: true }, { status: 201 })
  }),

  http.get(url('/products/:slug'), async ({ params }) => {
    await delay(200)
    const product = PRODUCTS.find((item) => item.slug === String(params.slug))
    return product ? HttpResponse.json(product) : notFound('Product not found.')
  }),

  http.get(url('/delivery/serviceability/:pinCode'), async ({ request, params }) => {
    await delay(300)
    const pinCode = String(params.pinCode)
    const search = new URL(request.url).searchParams
    const method: DeliveryMethod = search.get('method') === 'express' ? 'express' : 'standard'
    const subtotalMinor = Number(search.get('subtotalMinor') ?? 0)
    const shipping = quoteShipping(pinCode, subtotalMinor, method)
    const body: PinCodeCheck = {
      pinCode,
      serviceable: shipping.serviceable,
      etaDays: shipping.etaDays,
      assemblyAvailable: true,
      method,
      feeMinor: shipping.feeMinor,
      freeShippingApplied: shipping.freeShippingApplied,
      freeShippingAboveMinor: 2_500_000,
    }
    return HttpResponse.json(body)
  }),

  http.post(url(endpoints.checkout.couponValidate), async ({ request }) => {
    // Coupons are open to guests too, so no session check here.
    const body = (await request.json()) as { code?: string; subtotalMinor?: number }
    await delay(300)
    const result = validateCoupon(body.code ?? '', Number(body.subtotalMinor ?? 0))
    if (!result.ok) return HttpResponse.json({ code: result.code, message: result.message }, { status: 422 })
    return HttpResponse.json(result.quote)
  }),

  http.get(url(endpoints.account.addresses.list), ({ request }) => {
    if (!isAuthorised(request)) return unauthorised()
    return HttpResponse.json(state.addresses)
  }),

  http.post(url(endpoints.account.addresses.create), async ({ request }) => {
    if (!isAuthorised(request)) return unauthorised()
    const body = (await request.json()) as Omit<Address, 'id'>
    await delay(300)
    if (!/^\d{6}$/.test(body.pinCode)) {
      return HttpResponse.json({ code: 'VALIDATION', message: 'Enter a valid 6-digit PIN code.' }, { status: 422 })
    }
    const address: Address = { ...body, id: `addr-${Date.now()}` }
    state.addresses = [...state.addresses, address]
    return HttpResponse.json(address, { status: 201 })
  }),

  http.delete(url('/account/addresses/:addressId'), ({ request, params }) => {
    if (!isAuthorised(request)) return unauthorised()
    state.addresses = state.addresses.filter((item) => item.id !== String(params.addressId))
    return new HttpResponse(null, { status: 204 })
  }),

  http.get(url(endpoints.orders.list), ({ request }) => {
    if (!isAuthorised(request)) return unauthorised()
    return HttpResponse.json(state.orders)
  }),

  http.get(url('/orders/:orderId'), ({ request, params }) => {
    if (!isAuthorised(request)) return unauthorised()
    const order = state.orders.find((item) => item.id === String(params.orderId))
    return order ? HttpResponse.json(order) : notFound('Order not found.')
  }),

  /**
   * Creates the order only. Payment is taken by the payment provider, which then confirms the
   * payment with the server. Nothing here marks an order as paid.
   */
  http.post(url(endpoints.orders.create), async ({ request }) => {
    if (!isAuthorised(request)) return unauthorised()
    const payload = (await request.json()) as CheckoutPayload
    await delay(600)

    const items = priceLines(payload)
    const subtotalMinor = items.reduce((sum, item) => sum + item.unitPriceMinor * item.quantity, 0)
    const shipping = quoteShipping(payload.address.pinCode, subtotalMinor, payload.delivery.method)
    if (!shipping.serviceable) {
      return HttpResponse.json({ code: 'NOT_SERVICEABLE', message: 'We do not deliver to this PIN code yet.' }, { status: 422 })
    }
    const coupon = payload.couponCode ? validateCoupon(payload.couponCode, subtotalMinor) : undefined
    if (coupon && !coupon.ok) return HttpResponse.json({ code: coupon.code, message: coupon.message }, { status: 422 })
    const discountMinor = coupon?.ok ? coupon.quote.discountMinor : 0

    const order: Order = {
      id: `OF-${Math.floor(10_000 + Math.random() * 89_999)}`,
      placedAt: new Date().toISOString(),
      status: 'preparing',
      items,
      subtotalMinor,
      discountMinor,
      shippingMinor: shipping.feeMinor,
      couponCode: coupon?.ok ? coupon.quote.code : undefined,
      totalMinor: subtotalMinor - discountMinor + shipping.feeMinor,
      paymentMethod: payload.paymentMethod,
      address: payload.address,
    }
    state.orders = [order, ...state.orders]
    return HttpResponse.json(order, { status: 201 })
  }),

  /** No payment provider is connected in the mock, so payment confirmation is refused. */
  http.post(url('/orders/:orderId/payment/confirm'), async ({ request }) => {
    if (!isAuthorised(request)) return unauthorised()
    return HttpResponse.json(
      { code: 'PAYMENT_PROVIDER_NOT_CONNECTED', message: 'Online payment is not connected in this environment.' },
      { status: 501 },
    )
  }),
]
