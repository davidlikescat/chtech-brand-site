const stats = [
  { value: '5,120+', label: '취급 항목', color: 'text-[#FF00E5]' },
  { value: '1,280+', label: '협력 파트너', color: 'text-[#00F0FF]' },
  { value: '15년+', label: '유통 전문성', color: 'text-[#00FF66]' },
  { value: '99.2%', label: '정시 납기율', color: 'text-[#F0FF00]' },
]

export default function TrustSection() {
  return (
    <section className="py-20 sm:py-32 bg-bg-main relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-black tracking-tighter text-white text-center mb-12 sm:mb-24">
          데이터로 증명하는 <span className="text-text-muted">신뢰</span>
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card text-center group hover:bg-white transition-all duration-500 card-glow p-4 sm:p-6">
              <p className={`text-3xl sm:text-5xl lg:text-6xl font-black mb-2 sm:mb-4 ${stat.color} group-hover:text-black transition-colors tracking-tighter`}>
                {stat.value}
              </p>
              <p className="text-[10px] sm:text-xs font-black text-text-muted uppercase tracking-widest group-hover:text-black transition-colors">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
