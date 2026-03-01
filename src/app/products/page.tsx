import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getProducts, getCategories } from '@/lib/cafe24/client'
import type { Cafe24Product, Cafe24Category } from '@/lib/cafe24/types'
import ProductCard from '@/components/products/ProductCard'
import CategorySidebar from '@/components/products/CategorySidebar'
import SearchBar from '@/components/products/SearchBar'
import Pagination from '@/components/products/Pagination'

export const metadata: Metadata = {
  title: '제품 카탈로그 - CH테크',
  description: '볼트, 너트, 와셔, 앵커 등 5,000여 종의 체결부품을 확인하세요.',
}

const LIMIT = 24

async function ProductList({ searchParams }: { searchParams: { q?: string; offset?: string } }) {
  const offset = Number(searchParams.offset || 0)
  let products: Cafe24Product[] = []
  let categories: Cafe24Category[] = []

  try {
    ;[products, categories] = await Promise.all([
      getProducts({
        product_name: searchParams.q,
        limit: LIMIT,
        offset,
      }),
      getCategories(),
    ])
  } catch (error) {
    // Cafe24 API not connected yet - show empty state
    return (
      <div className="text-center py-20 text-gray-500">
        <p className="text-lg mb-2">카페24 API 연동 대기 중</p>
        <p className="text-sm">.env.local에 카페24 API 키를 설정해주세요.</p>
      </div>
    )
  }

  const hasMore = products.length === LIMIT

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <aside className="lg:w-56 shrink-0">
        <CategorySidebar categories={categories} />
      </aside>
      <div className="flex-1">
        {searchParams.q && (
          <p className="text-sm text-gray-500 mb-4">&quot;{searchParams.q}&quot; 검색 결과</p>
        )}
        {products.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <p className="text-lg mb-2">상품이 없습니다</p>
            <p className="text-sm">다른 검색어로 시도해 보세요.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {products.map((product) => (
                <ProductCard key={product.product_no} product={product} />
              ))}
            </div>
            <Pagination currentOffset={offset} limit={LIMIT} hasMore={hasMore} />
          </>
        )}
      </div>
    </div>
  )
}

export default async function ProductsPage(props: { searchParams: Promise<{ q?: string; offset?: string }> }) {
  const searchParams = await props.searchParams

  return (
    <div className="bg-[#000000] min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 lg:p-16 shadow-[0_20px_50px_rgba(255,255,255,0.05)]">
          <header className="mb-12 border-b border-gray-100 pb-8">
            <h1 className="text-5xl lg:text-7xl font-black text-black tracking-tighter uppercase italic">
              Product <span className="text-gray-300">Catalog</span>
            </h1>
            <p className="text-gray-500 mt-4 text-xl font-medium">검증된 품질의 5,000여 종 산업용 패스너</p>
          </header>

          <div className="mb-12">
            <Suspense fallback={null}>
              <SearchBar />
            </Suspense>
          </div>

          <Suspense fallback={<div className="text-center py-20 text-gray-400 font-bold uppercase tracking-widest">Loading Catalog...</div>}>
            <ProductList searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
