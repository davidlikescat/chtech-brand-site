import Link from 'next/link'

const categories = [
  { name: '볼트', slug: 'bolts', size: 'col-span-2', image: '/images/categories/bolt_bg.png' },
  { name: '너트', slug: 'nuts', size: 'col-span-1', image: '/images/categories/nut_bg.png' },
  { name: '와셔', slug: 'washers', size: 'col-span-1', image: '/images/categories/washer_bg.png' },
  { name: '앵커', slug: 'anchors', size: 'col-span-1', image: '/images/categories/anchor_bg.png' },
  { name: '나사', slug: 'screws', size: 'col-span-1', image: '/images/categories/screw_bg.png' },
  { name: '핀/리벳', slug: 'pins-rivets', size: 'col-span-1', image: '/images/categories/pin_bg.png' },
  { name: '특수체결', slug: 'special', size: 'col-span-2', image: '/images/categories/special_bg.png' },
]

export default function CategoryGrid() {
  return (
    <section className="py-24 bg-bg-main relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-8">
          <div>
            <h2 className="text-4xl lg:text-6xl font-black tracking-tighter text-white uppercase italic">
              Best <span className="text-text-muted">Selection</span>
            </h2>
            <p className="text-text-muted mt-2 font-medium">검증된 품질, 압도적인 라인업.</p>
          </div>
          <Link href="/products" className="text-white font-bold hover:underline mb-2 px-4 py-2 border border-white/20 rounded-lg text-sm">
            전체보기 →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products/${cat.slug}`}
              className={`glass-card group relative flex flex-col items-center justify-center py-16 transition-all duration-500 active:scale-95 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-white/10 hover:border-white/40 ${cat.size}`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center opacity-70 blur-[1px] group-hover:opacity-90 group-hover:blur-0 transition-all duration-700"
                style={{ backgroundImage: `url(${cat.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70 group-hover:from-black/40 group-hover:to-black/50 transition-all duration-500" />

              <span className="relative z-10 text-2xl font-black text-white group-hover:text-white transition-colors duration-300 uppercase tracking-widest drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]">
                {cat.name}
              </span>
              <div className="relative z-10 mt-4 h-0.5 w-0 group-hover:w-16 bg-white transition-all duration-500" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
