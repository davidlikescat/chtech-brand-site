import { getProducts } from '@/lib/cafe24/client'
import ProductCard from '@/components/products/ProductCard'

export default async function BestSellers() {
  const shopUrl = process.env.NEXT_PUBLIC_CAFE24_SHOP_URL || '#'

  let products
  try {
    products = await getProducts({ limit: 8 })
  } catch {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-center mb-10">인기 제품</h2>
          <p className="text-center text-gray-500">카페24 연동 후 표시됩니다.</p>
        </div>
      </section>
    )
  }

  if (!products || products.length === 0) return null

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-center mb-10">인기 제품</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard key={product.product_no} product={product} shopUrl={shopUrl} />
          ))}
        </div>
      </div>
    </section>
  )
}
