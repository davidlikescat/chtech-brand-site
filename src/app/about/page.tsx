import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '회사소개 - CH테크',
  description: 'CH테크는 볼트, 너트, 패스너 전문 유통 기업입니다.',
}

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-primary mb-4">CH테크 소개</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          정확한 규격, 빠른 납품, 합리적 가격으로 산업 현장을 지원합니다.
        </p>
      </div>

      <section className="mb-16">
        <h2 className="text-2xl font-semibold text-primary mb-6">비전과 미션</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="card p-8">
            <h3 className="text-xl font-medium text-accent mb-3">비전</h3>
            <p className="text-gray-600">대한민국 산업용 체결부품의 No.1 유통 파트너.</p>
          </div>
          <div className="card p-8">
            <h3 className="text-xl font-medium text-accent mb-3">미션</h3>
            <p className="text-gray-600">
              5,000여 종의 패스너를 정확한 규격과 빠른 납기로 공급하여 고객의 생산성을 높입니다.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-semibold text-primary mb-6">연혁</h2>
        <div className="space-y-4">
          {[
            { year: '2024', desc: '온라인 쇼핑몰 오픈' },
            { year: '2020', desc: '취급 품목 5,000종 달성' },
            { year: '2015', desc: 'B2B 대량 납품 시스템 구축' },
            { year: '2010', desc: 'CH테크 설립' },
          ].map((item) => (
            <div key={item.year} className="flex items-start gap-4">
              <span className="text-accent font-bold text-lg min-w-[60px]">{item.year}</span>
              <span className="text-gray-700">{item.desc}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-6">핵심 강점</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { title: '정확한 규격', desc: 'KS, ISO, JIS 등 국제 표준 규격 완벽 대응' },
            { title: '빠른 납품', desc: '재고 보유 품목 당일 출고, 주문제작 최단 납기' },
            { title: '합리적 가격', desc: '제조사 직거래 기반 경쟁력 있는 가격 제공' },
          ].map((item) => (
            <div key={item.title} className="card p-6">
              <h3 className="text-xl font-medium text-primary mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
