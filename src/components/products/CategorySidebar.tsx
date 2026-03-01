import Link from 'next/link'
import type { Cafe24Category } from '@/lib/cafe24/types'

interface CategorySidebarProps {
  categories: Cafe24Category[]
  currentCategory?: string
}

export default function CategorySidebar({ categories, currentCategory }: CategorySidebarProps) {
  const topCategories = categories.filter((c) => c.category_depth === 1)

  return (
    <nav className="w-full">
      <h3 className="text-lg font-semibold text-primary mb-4">카테고리</h3>
      <ul className="space-y-1">
        <li>
          <Link href="/products"
            className={`block px-3 py-2 rounded text-sm transition-colors ${!currentCategory ? 'bg-accent text-white' : 'hover:bg-surface'}`}>
            전체 제품
          </Link>
        </li>
        {topCategories.map((cat) => (
          <li key={cat.category_no}>
            <Link href={`/products/${cat.category_no}`}
              className={`block px-3 py-2 rounded text-sm transition-colors ${currentCategory === String(cat.category_no) ? 'bg-accent text-white' : 'hover:bg-surface'}`}>
              {cat.category_name}
              {cat.product_count > 0 && <span className="text-xs text-gray-400 ml-1">({cat.product_count})</span>}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
