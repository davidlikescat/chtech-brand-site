import { NextRequest, NextResponse } from 'next/server'
import { getProducts } from '@/lib/cafe24/client'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const category = searchParams.get('category')
  const search = searchParams.get('q')
  const limit = searchParams.get('limit')
  const offset = searchParams.get('offset')

  try {
    const products = await getProducts({
      category: category ? Number(category) : undefined,
      product_name: search || undefined,
      limit: limit ? Number(limit) : 24,
      offset: offset ? Number(offset) : 0,
    })

    return NextResponse.json({ products })
  } catch (error) {
    console.error('Products API error:', error)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}
