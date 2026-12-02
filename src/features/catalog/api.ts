import { apiClient } from '@/services/http/axiosClient'
import { endpoints } from '@/services/api/endpoints'
import type { Paginated, Product, ProductListParams } from '@/types/domain'

/** Arrays travel as comma-separated values so query strings stay flat and cacheable. */
function toQuery({ productTypes, materials, colourFamilies, ...rest }: ProductListParams) {
  const join = (values?: readonly string[]) => (values?.length ? values.join(',') : undefined)
  return {
    ...rest,
    productTypes: join(productTypes),
    materials: join(materials),
    colourFamilies: join(colourFamilies),
  }
}

export const catalogApi = {
  list: (params: ProductListParams) =>
    apiClient
      .get<Paginated<Product>>(endpoints.products.list, { params: toQuery(params) })
      .then((r) => r.data),
  detail: (slug: string) =>
    apiClient.get<Product>(endpoints.products.detail(slug)).then((r) => r.data),
}
