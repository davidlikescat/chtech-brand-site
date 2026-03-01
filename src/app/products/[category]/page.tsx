import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getCategoryProducts, getCategories } from '@/lib/cafe24/client'
import type { Cafe24Product, Cafe24Category } from '@/lib/cafe24/types'
import ProductCard from '@/components/products/ProductCard'
import CategorySidebar from '@/components/products/CategorySidebar'
import Pagination from '@/components/products/Pagination'

const LIMIT = 24

export async function generateMetadata(props: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const params = await props.params
  try {
    const categories = await getCategories()
    const cat = categories.find((c) => c.category_no === Number(params.category))
    return {
      title: `${cat?.category_name || '카테고리'} - CH테크`,
      description: `${cat?.category_name || ''} 제품 목록을 확인하세요.`,
    }
  } catch {
    return { title: '카테고리 - CH테크' }
  }
}

async function CategoryProductList({ categoryNo, offset }: { categoryNo: number; offset: number }) {
  const shopUrl = process.env.NEXT_PUBLIC_CAFE24_SHOP_URL || '#'

  let products: Cafe24Product[] = []
  let categories: Cafe24Category[] = []

  try {
    ;[products, categories] = await Promise.all([
      getCategoryProducts(categoryNo, LIMIT, offset),
      getCategories(),
    ])
  } catch {
    return (
      <div className="text-center py-20 text-gray-500">
        <p className="text-lg mb-2">카페24 API 연동 대기 중</p>
        <p className="text-sm">.env.local에 카페24 API 키를 설정해주세요.</p>
      </div>
    )
  }

  const currentCat = categories.find((c) => c.category_no === categoryNo)
  const hasMore = products.length === LIMIT

  return (
    <>
      <h1 className="text-3xl font-bold text-primary mb-8">{currentCat?.category_name || '카테고리'}</h1>
      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-56 shrink-0">
          <CategorySidebar categories={categories} currentCategory={String(categoryNo)} />
        </aside>
        <div className="flex-1">
          {products.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              <p>이 카테고리에 등록된 상품이 없습니다.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {products.map((product) => (
                  <ProductCard key={product.product_no} product={product} shopUrl={shopUrl} />
                ))}
              </div>
              <Pagination currentOffset={offset} limit={LIMIT} hasMore={hasMore} />
            </>
          )}
        </div>
      </div>
    </>
  )
}

export default async function CategoryPage(props: {
  params: Promise<{ category: string }>
  searchParams: Promise<{ offset?: string }>
}) {
  const params = await props.params
  const searchParams = await props.searchParams
  const categoryNo = Number(params.category)
  const offset = Number(searchParams.offset || 0)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Suspense fallback={<div className="text-center py-20 text-gray-500">로딩 중...</div>}>
        <CategoryProductList categoryNo={categoryNo} offset={offset} />
      </Suspense>
    </div>
  )
}
