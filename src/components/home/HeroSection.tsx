import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-3xl">
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
            정확한 규격,<br />빠른 납품.
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-xl">
            볼트, 너트, 패스너 전문 도소매. 5,000여 종의 산업용 체결부품을
            합리적 가격에 공급합니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/products" className="btn-primary text-center">
              제품 카탈로그 보기
            </Link>
            <Link href="/quote" className="btn-secondary text-center border border-gray-500">
              견적요청
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
