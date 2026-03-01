import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '회사소개 - CH테크',
  description: 'CH테크는 볼트, 너트, 패스너 전문 유통 기업입니다.',
}

export default function AboutPage() {
  return (
    <div className="bg-[#000000] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-24">
          <h1 className="text-6xl lg:text-8xl font-black text-white mb-8 tracking-tighter uppercase italic">
            CH <span className="text-text-muted italic">TECH</span>
          </h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed">
            정확한 데이터와 혁신적인 물류 시스템으로<br />
            산업용 체결부품 유통의 새로운 기준을 제시합니다.
          </p>
        </div>

        <section className="mb-32">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-2xl shadow-[0_20px_50px_rgba(255,255,255,0.05)] transform hover:-translate-y-2 transition-transform duration-500">
              <h2 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-4">Vision</h2>
              <h3 className="text-4xl font-black text-black mb-6 tracking-tight">비전</h3>
              <p className="text-lg text-gray-700 font-medium leading-relaxed">
                대한민국 산업용 체결부품의<br />
                <span className="text-black font-black">No.1 디지털 유통 파트너.</span>
              </p>
            </div>
            <div className="bg-white p-12 rounded-2xl shadow-[0_20px_50px_rgba(255,255,255,0.05)] transform hover:-translate-y-2 transition-transform duration-500">
              <h2 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-4">Mission</h2>
              <h3 className="text-4xl font-black text-black mb-6 tracking-tight">미션</h3>
              <p className="text-lg text-gray-700 font-medium leading-relaxed">
                5,000여 종의 패스너를 정확한 규격과 빠른 납기로 공급하여 <span className="text-black font-black">고객의 생산 가치를 극대화</span>합니다.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-32 bg-white p-16 rounded-3xl shadow-[0_20px_50px_rgba(255,255,255,0.05)]">
          <div className="max-w-3xl">
            <h2 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-4">History</h2>
            <h3 className="text-5xl font-black text-black mb-16 tracking-tight italic">연혁</h3>
            <div className="space-y-12">
              {[
                { year: '2024', desc: '온라인 쇼핑몰 오픈 및 디지털 전환 가속화', highlight: true },
                { year: '2020', desc: '취급 품목 5,000종 돌성 및 스마트 물류 도입' },
                { year: '2015', desc: 'B2B 대량 납품 시스템 및 전산 거점 확보' },
                { year: '2010', desc: 'CH테크 설립' },
              ].map((item) => (
                <div key={item.year} className="flex items-start gap-12 group">
                  <span className={`text-4xl font-black tracking-tighter ${item.highlight ? 'text-black' : 'text-gray-300 group-hover:text-black'} transition-colors duration-300 min-w-[120px]`}>
                    {item.year}
                  </span>
                  <div className="flex-1 pt-2">
                    <p className={`text-xl font-bold ${item.highlight ? 'text-black' : 'text-gray-500 group-hover:text-black'} transition-colors duration-300`}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-end justify-between mb-16 border-b border-white/10 pb-8">
            <h2 className="text-4xl lg:text-6xl font-black tracking-tighter text-white uppercase italic">
              Core <span className="text-text-muted">Value</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { title: '정확한 규격', desc: 'KS, ISO, JIS 등 국제 표준 규격 완벽 대응 및 전수 검사 시스템' },
              { title: '빠른 납품', desc: '전 품목 재고 보유를 통한 당일 출고 시스템 및 익일 현장 도착' },
              { title: '합리적 가격', desc: '제조사 직거래 및 유통 마진 혁신을 통한 압도적 가격 경쟁력' },
            ].map((item) => (
              <div key={item.title} className="bg-white p-10 rounded-2xl shadow-[0_20px_50px_rgba(255,255,255,0.05)] transform hover:-translate-y-2 transition-all duration-500">
                <h3 className="text-2xl font-black text-black mb-4 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-gray-600 font-medium leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
