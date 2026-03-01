import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '문의하기 - CH테크',
  description: 'CH테크에 문의하세요. 전화, 이메일, 방문 상담 안내.',
}

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-primary mb-4">문의하기</h1>
      <p className="text-gray-600 mb-12">제품이나 서비스에 대해 궁금한 점이 있으시면 연락해 주세요.</p>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-xl font-medium text-primary mb-2">전화 상담</h3>
            <p className="text-2xl font-bold text-accent mb-1">000-0000-0000</p>
            <p className="text-sm text-gray-500">평일 09:00 ~ 18:00 (점심 12:00 ~ 13:00)</p>
          </div>
          <div className="card p-6">
            <h3 className="text-xl font-medium text-primary mb-2">이메일</h3>
            <a href="mailto:info@chtech.co.kr" className="text-lg text-accent hover:underline">info@chtech.co.kr</a>
            <p className="text-sm text-gray-500 mt-1">영업일 기준 1일 이내 회신</p>
          </div>
          <div className="card p-6">
            <h3 className="text-xl font-medium text-primary mb-2">주소</h3>
            <p className="text-gray-700">서울특별시 OO구 OO로 000</p>
            <p className="text-sm text-gray-500 mt-1">방문 상담은 사전 예약 부탁드립니다.</p>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-8 flex flex-col justify-center">
          <h3 className="text-xl font-medium text-primary mb-4">견적이 필요하신가요?</h3>
          <p className="text-gray-600 mb-6">
            필요한 품목과 수량을 알려주시면 빠르게 견적서를 보내드립니다.
            온라인으로 간편하게 견적을 요청하세요.
          </p>
          <Link href="/quote" className="btn-primary text-center">견적요청 바로가기</Link>
        </div>
      </div>
    </div>
  )
}
