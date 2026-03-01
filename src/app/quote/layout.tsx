import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '견적요청 - CH테크',
  description: '볼트, 너트, 패스너 견적을 요청하세요. 영업일 기준 1일 이내 회신.',
}

export default function QuoteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
