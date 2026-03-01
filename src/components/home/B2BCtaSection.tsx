import Link from 'next/link'

export default function B2BCtaSection() {
  return (
    <section className="py-16 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-semibold text-white mb-4">대량 구매가 필요하신가요?</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          B2B 고객을 위한 맞춤 견적을 제공합니다.
          수량, 규격, 납기에 맞춰 최적의 가격을 안내해 드립니다.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/quote" className="btn-primary text-center">견적요청 하기</Link>
          <Link href="/contact" className="btn-secondary text-center border border-gray-500">상담 문의</Link>
        </div>
      </div>
    </section>
  )
}
