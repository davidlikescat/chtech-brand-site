import Link from 'next/link'

const categories = [
  { name: '볼트', slug: 'bolts', icon: '🔩' },
  { name: '너트', slug: 'nuts', icon: '⚙️' },
  { name: '와셔', slug: 'washers', icon: '⭕' },
  { name: '앵커', slug: 'anchors', icon: '📌' },
  { name: '나사', slug: 'screws', icon: '🪛' },
  { name: '핀/리벳', slug: 'pins-rivets', icon: '📍' },
  { name: '특수체결', slug: 'special', icon: '🔧' },
  { name: '전체보기', slug: '', icon: '📋' },
]

export default function CategoryGrid() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-center mb-10">제품 카테고리</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.slug ? `/products/${cat.slug}` : '/products'}
              className="card flex flex-col items-center py-6 hover:border-accent"
            >
              <span className="text-3xl mb-3">{cat.icon}</span>
              <span className="font-medium text-gray-800">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
