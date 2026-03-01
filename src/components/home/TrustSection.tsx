const stats = [
  { value: '5,000+', label: '취급 품목' },
  { value: '500+', label: '거래처' },
  { value: '15년+', label: '업력' },
  { value: '99%', label: '납기 준수율' },
]

export default function TrustSection() {
  return (
    <section className="py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-center mb-10">CH테크를 선택하는 이유</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl lg:text-4xl font-bold text-accent mb-2">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
