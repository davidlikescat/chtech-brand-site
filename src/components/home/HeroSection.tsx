import Image from 'next/image'
import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative min-h-[80vh] sm:min-h-[90vh] flex items-center pt-10 sm:pt-20 overflow-hidden mesh-gradient">
      {/* Decorative Subtle Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-[10px] font-black mb-6 sm:mb-10 tracking-widest uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              산업용 체결부품의 새로운 기준
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[2.75rem] xl:text-5xl font-black leading-[1.3] tracking-tighter mb-8 sm:mb-12 text-white">
              고객의 방향에 맞춘 협업으로,<br />
              <span className="bg-white text-black px-2 sm:px-3 inline-block mt-2">최적의 품질</span>을 구현합니다.
            </h1>

            <p className="text-base sm:text-xl text-text-muted mb-8 sm:mb-12 max-w-lg leading-relaxed font-medium">
              산업용 체결부품 유통의 디지털 혁신. <br />
              정확한 데이터와 스마트 물류 시스템을 기반으로 <br />
              비즈니스의 압도적인 속도감을 제공합니다.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              <Link href="/products" className="btn-modern-primary text-sm sm:text-xl px-8 sm:px-12 border border-white">
                제품 카탈로그 탐색
              </Link>
              <Link href="/quote" className="btn-modern-outline text-sm sm:text-xl px-8 sm:px-12 border border-white/20">
                간편 견적 요청
              </Link>
            </div>

            <div className="mt-12 sm:mt-20 flex items-center gap-6 sm:gap-12 border-t border-white/5 pt-8 sm:pt-12">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white tracking-tighter">5,000+</div>
                <div className="text-[10px] sm:text-xs text-text-muted font-bold uppercase tracking-widest mt-1">보유 품목</div>
              </div>
              <div className="w-px h-8 sm:h-10 bg-white/10" />
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white tracking-tighter">98.5%</div>
                <div className="text-[10px] sm:text-xs text-text-muted font-bold uppercase tracking-widest mt-1">당일 출고</div>
              </div>
              <div className="w-px h-8 sm:h-10 bg-white/10" />
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white tracking-tighter">1,200+</div>
                <div className="text-[10px] sm:text-xs text-text-muted font-bold uppercase tracking-widest mt-1">협력 파트너</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="relative z-10 glass-card p-4 -rotate-2 hover:rotate-0 transition-all duration-700 bg-white/5 border-white/10">
              <div className="aspect-[4/5] bg-neutral-900 rounded-xl overflow-hidden border border-white/5 relative">
                <Image
                  src="/images/hero_warehouse.png"
                  alt="CH테크 물류 창고"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 50vw, 0vw"
                  priority
                />
              </div>
            </div>
            <div className="absolute inset-0 bg-white/5 blur-[120px] -z-10 rounded-full scale-110" />
          </div>
        </div>
      </div>
    </section>
  )
}
