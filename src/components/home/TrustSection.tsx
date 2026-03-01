const stats = [
  { value: '5,120+', label: '취급 항목', color: 'text-[#FF00E5]' }, // Neon Pink
  { value: '1,280+', label: '협력 파트너', color: 'text-[#00F0FF]' }, // Neon Cyan
  { value: '15년+', label: '유통 전문성', color: 'text-[#00FF66]' }, // Neon Green
  { value: '99.2%', label: '정시 납기율', color: 'text-[#F0FF00]' }, // Neon Yellow
]

export default function TrustSection() {
  return (
    <section className="py-32 bg-bg-main relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl lg:text-5xl font-black tracking-tighter text-white text-center mb-24">
          데이터로 증명하는 <span className="text-text-muted">신뢰</span>
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card text-center group hover:bg-white transition-all duration-500 card-glow">
              <p className={`text-5xl lg:text-6xl font-black mb-4 ${stat.color} group-hover:text-black transition-colors tracking-tighter`}>
                {stat.value}
              </p>
              <p className="text-xs font-black text-text-muted uppercase tracking-widest group-hover:text-black transition-colors">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
