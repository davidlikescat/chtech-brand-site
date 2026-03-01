import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-primary text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-white text-lg font-bold mb-3">CH테크</h3>
            <p className="text-sm leading-relaxed">
              볼트, 너트, 패스너 전문 유통.<br />
              정확한 규격, 빠른 납품, 합리적 가격.
            </p>
            <div className="mt-4 text-sm space-y-1">
              <p>전화: 000-0000-0000</p>
              <p>이메일: info@chtech.co.kr</p>
              <p>주소: 서울특별시 OO구 OO로 000</p>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">빠른 링크</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-white transition-colors">제품 카탈로그</Link></li>
              <li><Link href="/quote" className="hover:text-white transition-colors">견적요청</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">회사소개</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">문의하기</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">온라인 쇼핑</h4>
            <p className="text-sm mb-3">카페24 쇼핑몰에서 바로 주문하세요.</p>
            <a
              href={process.env.NEXT_PUBLIC_CAFE24_SHOP_URL || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm inline-block py-2 px-4"
            >
              쇼핑몰 바로가기
            </a>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} CH테크. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
