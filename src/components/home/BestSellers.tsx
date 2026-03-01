import { getProducts } from '@/lib/cafe24/client'
import ProductCard from '@/components/products/ProductCard'
import type { Cafe24Product } from '@/lib/cafe24/types'

export default async function BestSellers() {
  try {
    const products = await getProducts({ limit: 8 })

    if (!products || products.length === 0) {
      return null
    }

    return (
      <section className="py-32 bg-bg-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-16 border-b border-white/5 pb-10">
            <div>
              <h2 className="text-4xl lg:text-6xl font-black tracking-tighter text-white uppercase italic">
                인기 <span className="text-text-muted">제품</span>
              </h2>
              <p className="text-text-muted mt-2 font-medium">검증된 품질, 압도적인 선택.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {products.map((product: Cafe24Product) => (
              <ProductCard
                key={product.product_no}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>
    )
  } catch (error) {
    console.error('Error in BestSellers:', error)
    return (
      <section className="py-24 bg-bg-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card text-center py-12">
            <p className="text-text-muted">상품을 불러오는 중 오류가 발생했습니다.</p>
          </div>
        </div>
      </section>
    )
  }
}
