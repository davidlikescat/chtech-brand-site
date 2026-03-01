'use client'

import { useRouter, useSearchParams } from 'next/navigation'

interface PaginationProps {
  currentOffset: number
  limit: number
  hasMore: boolean
}

export default function Pagination({ currentOffset, limit, hasMore }: PaginationProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentPage = Math.floor(currentOffset / limit) + 1

  const goToPage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString())
    const newOffset = (page - 1) * limit
    if (newOffset > 0) {
      params.set('offset', String(newOffset))
    } else {
      params.delete('offset')
    }
    router.push(`/products?${params.toString()}`)
  }

  return (
    <div className="flex items-center justify-center gap-4 mt-8">
      <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage <= 1}
        className="px-4 py-2 text-sm border rounded-lg disabled:opacity-30 hover:bg-surface transition-colors cursor-pointer">
        이전
      </button>
      <span className="text-sm text-gray-600">페이지 {currentPage}</span>
      <button onClick={() => goToPage(currentPage + 1)} disabled={!hasMore}
        className="px-4 py-2 text-sm border rounded-lg disabled:opacity-30 hover:bg-surface transition-colors cursor-pointer">
        다음
      </button>
    </div>
  )
}
