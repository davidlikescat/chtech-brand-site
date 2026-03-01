import Image from 'next/image'
import type { Cafe24Product } from '@/lib/cafe24/types'

interface ProductCardProps {
  product: Cafe24Product
  shopUrl: string
}

export default function ProductCard({ product, shopUrl }: ProductCardProps) {
  const price = Number(product.price).toLocaleString('ko-KR')
  const productUrl = `${shopUrl}/product/detail.html?product_no=${product.product_no}`

  return (
    <div className="card group">
      <div className="aspect-square bg-surface rounded-lg mb-3 overflow-hidden relative">
        {product.list_image ? (
          <Image
            src={product.list_image}
            alt={product.product_name}
            fill
            className="object-contain p-2 group-hover:scale-105 transition-transform"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
            이미지 없음
          </div>
        )}
      </div>
      <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2">{product.product_name}</h3>
      {product.summary_description && (
        <p className="text-xs text-gray-500 font-mono mb-2 line-clamp-1">{product.summary_description}</p>
      )}
      <p className="text-lg font-bold text-primary mb-3">{price}원</p>
      <a href={productUrl} target="_blank" rel="noopener noreferrer" className="block btn-primary text-sm text-center py-2">
        구매하기
      </a>
    </div>
  )
}
