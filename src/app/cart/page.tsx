'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart()
  const { user, isLoggedIn } = useAuth()
  const shopUrl = process.env.NEXT_PUBLIC_CAFE24_SHOP_URL || ''

  // 카페24 장바구니에 상품 추가하고 결제 페이지로 이동
  const handleCheckout = () => {
    if (items.length === 0) return

    // 카페24 장바구니 URL 구성 - 회원 정보와 함께
    const firstItem = items[0]
    const params = new URLSearchParams({
      product_no: String(firstItem.product_no),
      quantity: String(firstItem.quantity),
    })

    // 로그인 상태면 회원 ID 전달
    if (user?.member_id) {
      params.set('member_id', user.member_id)
    }

    const checkoutUrl = `${shopUrl}/order/basket.html?${params.toString()}`
    window.open(checkoutUrl, '_blank')
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <div className="glass-card text-center p-16 max-w-md">
          <svg className="w-16 h-16 mx-auto mb-6 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
          </svg>
          <h2 className="text-2xl font-black text-white mb-3 tracking-tight">장바구니가 비어있습니다</h2>
          <p className="text-text-muted text-sm mb-8">카탈로그에서 필요한 제품을 담아보세요.</p>
          <Link href="/products" className="btn-modern-primary text-xs py-3 px-8 uppercase tracking-widest">
            제품 카탈로그 보기
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-end justify-between mb-12 border-b border-white/5 pb-8">
        <div>
          <h1 className="text-4xl lg:text-6xl font-black tracking-tighter text-white uppercase italic">
            장바구니
          </h1>
          <p className="text-text-muted mt-2 font-medium">{items.length}개 상품</p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-text-muted hover:text-red-400 transition-colors uppercase tracking-widest font-bold"
        >
          전체 삭제
        </button>
      </div>

      {/* 상품 리스트 */}
      <div className="space-y-4 mb-12">
        {items.map((item) => (
          <div key={item.product_no} className="glass-card flex items-center gap-6 p-4">
            {/* 이미지 */}
            <div className="w-20 h-20 bg-neutral-900 rounded-xl overflow-hidden relative shrink-0">
              {item.list_image ? (
                <Image
                  src={item.list_image}
                  alt={item.product_name}
                  fill
                  className="object-contain p-2"
                  sizes="80px"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-text-muted text-[8px] uppercase">
                  No img
                </div>
              )}
            </div>

            {/* 상품 정보 */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-white truncate">{item.product_name}</h3>
              <p className="text-sm text-text-muted mt-1">
                {Number(item.price).toLocaleString('ko-KR')}원
              </p>
            </div>

            {/* 수량 조절 */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.product_no, item.quantity - 1)}
                disabled={item.quantity <= 1}
                className="w-8 h-8 rounded-lg border border-white/10 text-white text-sm flex items-center justify-center hover:bg-white/10 disabled:opacity-30 transition-colors"
              >
                -
              </button>
              <span className="w-10 text-center text-sm font-bold text-white">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.product_no, item.quantity + 1)}
                className="w-8 h-8 rounded-lg border border-white/10 text-white text-sm flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                +
              </button>
            </div>

            {/* 소계 */}
            <p className="text-lg font-black text-white w-28 text-right tracking-tighter">
              {(Number(item.price) * item.quantity).toLocaleString('ko-KR')}원
            </p>

            {/* 삭제 */}
            <button
              onClick={() => removeItem(item.product_no)}
              className="text-text-muted hover:text-red-400 transition-colors p-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* 결제 영역 */}
      <div className="glass-card p-8 card-glow">
        {/* 로그인 상태 표시 */}
        {isLoggedIn ? (
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/5">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-white">{user?.name}님</p>
              <p className="text-[10px] text-text-muted">{user?.email}</p>
            </div>
          </div>
        ) : (
          <div className="bg-white/5 rounded-xl p-4 mb-6 border border-white/10">
            <p className="text-sm text-text-muted mb-3">
              결제하려면 로그인이 필요합니다.
            </p>
            <div className="flex gap-3">
              <Link href="/login" className="btn-modern-outline text-xs py-2 px-6 uppercase tracking-widest">
                로그인
              </Link>
              <Link href="/signup" className="text-xs text-text-muted hover:text-white transition-colors py-2 font-bold">
                회원가입
              </Link>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-8">
          <span className="text-text-muted font-bold uppercase tracking-widest text-xs">합계</span>
          <span className="text-3xl font-black text-white tracking-tighter">
            {totalPrice.toLocaleString('ko-KR')}원
          </span>
        </div>

        <button
          onClick={handleCheckout}
          disabled={!isLoggedIn}
          className="btn-modern-primary w-full text-sm py-4 uppercase tracking-widest border border-white disabled:opacity-40 disabled:cursor-not-allowed"
        >
          결제하기
        </button>

        <p className="text-center text-text-muted text-[10px] mt-4 uppercase tracking-wider">
          결제는 카페24 보안 결제 시스템을 통해 안전하게 처리됩니다
        </p>
      </div>
    </div>
  )
}
