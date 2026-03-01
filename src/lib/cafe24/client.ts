import { Cafe24Product, Cafe24Category, Cafe24Customer, ProductListParams, CreateCustomerParams } from './types'

const MALL_ID = process.env.CAFE24_MALL_ID || ''
const ACCESS_TOKEN = process.env.CAFE24_ACCESS_TOKEN || ''

const BASE_URL = `https://${MALL_ID}.cafe24api.com/api/v2`

async function cafe24Fetch<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`)
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value) url.searchParams.set(key, value)
    })
  }

  const res = await fetch(url.toString(), {
    headers: {
      'Authorization': `Bearer ${ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
      'X-Cafe24-Api-Version': '2024-06-01',
    },
    next: { revalidate: 3600 },
  })

  if (!res.ok) {
    throw new Error(`Cafe24 API error: ${res.status} ${res.statusText}`)
  }

  return res.json()
}

export async function getProducts(params?: ProductListParams) {
  const queryParams: Record<string, string> = {
    limit: String(params?.limit || 24),
    selling: params?.selling || 'T',
  }
  if (params?.offset) queryParams.offset = String(params.offset)
  if (params?.category) queryParams.category = String(params.category)
  if (params?.product_name) queryParams.product_name = params.product_name
  if (params?.since_product_no) queryParams.since_product_no = String(params.since_product_no)

  const data = await cafe24Fetch<{ products: Cafe24Product[] }>('/products', queryParams)
  return data.products
}

export async function getProduct(productNo: number) {
  const data = await cafe24Fetch<{ product: Cafe24Product }>(`/products/${productNo}`)
  return data.product
}

export async function getCategories() {
  const data = await cafe24Fetch<{ categories: Cafe24Category[] }>('/categories')
  return data.categories
}

export async function getCategoryProducts(categoryNo: number, limit = 24, offset = 0) {
  const data = await cafe24Fetch<{ products: Cafe24Product[] }>(
    `/categories/${categoryNo}/products`,
    { limit: String(limit), offset: String(offset) }
  )
  return data.products
}

// ── Customer API (Admin) ──

async function cafe24Post<T>(endpoint: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
      'X-Cafe24-Api-Version': '2024-06-01',
    },
    body: JSON.stringify({ request: body }),
  })

  if (!res.ok) {
    const errorBody = await res.text()
    throw new Error(`Cafe24 API error: ${res.status} ${errorBody}`)
  }

  return res.json()
}

export async function createCustomer(params: CreateCustomerParams): Promise<Cafe24Customer> {
  const data = await cafe24Post<{ customer: Cafe24Customer }>('/admin/customers', { ...params })
  return data.customer
}

export async function searchCustomerByEmail(email: string): Promise<Cafe24Customer | null> {
  try {
    const data = await cafe24Fetch<{ customers: Cafe24Customer[] }>('/admin/customers', { email })
    return data.customers?.[0] || null
  } catch {
    return null
  }
}

export async function searchCustomerById(memberId: string): Promise<Cafe24Customer | null> {
  try {
    const data = await cafe24Fetch<{ customers: Cafe24Customer[] }>('/admin/customers', { member_id: memberId })
    return data.customers?.[0] || null
  } catch {
    return null
  }
}
