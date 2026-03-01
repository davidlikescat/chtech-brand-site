export interface Cafe24Product {
  product_no: number
  product_code: string
  product_name: string
  price: string
  retail_price: string
  detail_image: string
  list_image: string
  small_image: string
  tiny_image: string
  product_tag: string
  description: string
  simple_description: string
  summary_description: string
  selling: string
  category: { category_no: number }[]
  created_date: string
  updated_date: string
}

export interface Cafe24Category {
  category_no: number
  category_depth: number
  parent_category_no: number
  category_name: string
  full_category_name: { 1?: string; 2?: string; 3?: string }
  product_count: number
}

export interface ProductListParams {
  category?: number
  product_name?: string
  limit?: number
  offset?: number
  since_product_no?: number
  selling?: 'T' | 'F'
}

export interface Cafe24Customer {
  member_id: string
  name: string
  name_english?: string
  email: string
  phone: string
  cellphone?: string
  memo?: string
  created_date?: string
  updated_date?: string
}

export interface CreateCustomerParams {
  member_id: string
  passwd: string
  name: string
  email: string
  phone: string
  cellphone?: string
  memo?: string
}
