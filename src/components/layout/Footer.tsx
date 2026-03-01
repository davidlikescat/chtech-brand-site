import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-bg-main text-text-muted border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="sm:col-span-2 lg:col-span-5">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-black text-black">
                C
              </div>
              <span className="text-xl font-black tracking-tighter text-white">
                CH TECH
              </span>
            </Link>
            <p className="text-sm sm:text-base leading-relaxed max-w-sm mb-8 font-medium">
              산업용 체결부품 유통의 디지털 트랜스포메이션을 선도합니다. <br />
              정확한 데이터와 스마트 물류 시스템으로 최적의 공급망을 구축합니다.
            </p>
            <div className="space-y-3 text-xs sm:text-sm font-bold">
              <p className="flex justify-between border-b border-white/5 pb-2">
                <span className="uppercase tracking-widest">Business ID</span>
                <span className="text-white">000-00-00000</span>
              </p>
              <p className="flex justify-between border-b border-white/5 pb-2">
                <span className="uppercase tracking-widest">Location</span>
                <span className="text-white">Seoul, Republic of Korea</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-black mb-6 text-xs sm:text-sm uppercase tracking-[0.2em]">메뉴</h4>
            <ul className="space-y-4 text-sm sm:text-base font-bold">
              <li><Link href="/products" className="hover:text-white transition-colors">제품 카탈로그</Link></li>
              <li><Link href="/quote" className="hover:text-white transition-colors">간편 견적요청</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">회사소개</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">문의하기</Link></li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-5">
            <div className="glass-card bg-white/[0.02] border-white/10 p-8 sm:p-10 rounded-[2rem] card-glow">
              <h4 className="text-white font-black mb-4 text-xs sm:text-sm uppercase tracking-[0.2em]">빠른 주문</h4>
              <p className="text-sm sm:text-base mb-8 leading-relaxed font-medium">5,000여 종의 체결부품을 카탈로그에서 확인하고 장바구니에 담아 주문하세요.</p>
              <Link
                href="/products"
                className="btn-modern-primary w-full text-xs sm:text-sm py-4 uppercase tracking-widest border border-white"
              >
                제품 카탈로그 보기
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-24 pt-8 sm:pt-10 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-bold text-text-muted uppercase tracking-widest">
            &copy; {new Date().getFullYear()} 씨에이치테크 주식회사. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-xs sm:text-sm font-bold uppercase tracking-widest">
            <Link href="/privacy" className="hover:text-white transition-colors">개인정보처리방침</Link>
            <Link href="/terms" className="hover:text-white transition-colors">이용약관</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
