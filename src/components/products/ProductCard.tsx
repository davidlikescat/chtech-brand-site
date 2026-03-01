'use client'

import Image from 'next/image'
import type { Cafe24Product } from '@/lib/cafe24/types'
import { useCart } from '@/context/CartContext'
import { useState } from 'react'

interface ProductCardProps {
  product: Cafe24Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const price = Number(product.price).toLocaleString('ko-KR')
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addItem({
      product_no: product.product_no,
      product_name: product.product_name,
      price: product.price,
      list_image: product.list_image,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="glass-card group flex flex-col h-full border-white/5 hover:border-white/40 card-glow p-0 overflow-hidden">
      <div className="aspect-square bg-neutral-900 overflow-hidden relative border-b border-white/5">
        {product.list_image ? (
          <Image
            src={product.list_image}
            alt={product.product_name}
            fill
            className="object-contain p-6 group-hover:scale-110 transition-transform duration-700"
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-text-muted text-[10px] font-bold uppercase tracking-widest">
            No Image
          </div>
        )}
      </div>
      <div className="p-6 flex-1 flex flex-col bg-black">
        <h3 className="text-sm font-black text-white line-clamp-2 mb-3 leading-tight group-hover:text-text-muted transition-colors">
          {product.product_name}
        </h3>
        {product.summary_description && (
          <p className="text-[10px] text-text-muted font-bold mb-4 line-clamp-1 uppercase tracking-tight opacity-50">{product.summary_description}</p>
        )}
        <div className="mt-auto">
          <p className="text-xl font-black text-white mb-6 tracking-tighter">{price}원</p>
          <button
            onClick={handleAddToCart}
            className={`w-full text-[10px] py-3 uppercase tracking-widest transition-all duration-300 ${
              added
                ? 'btn-modern-outline border-green-400 text-green-400'
                : 'btn-modern-primary'
            }`}
          >
            {added ? '담았습니다 ✓' : '장바구니 담기'}
          </button>
        </div>
      </div>
    </div>
  )
}
