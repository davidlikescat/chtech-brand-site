import Link from 'next/link'

export default function B2BCtaSection() {
  return (
    <section className="py-20 sm:py-32 bg-bg-main relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-card bg-white/[0.02] border-white/10 p-10 sm:p-16 lg:p-24 text-center rounded-[2rem] sm:rounded-[3rem] card-glow">
          <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black text-white mb-6 sm:mb-8 tracking-tighter uppercase italic">
            B2B <span className="text-text-muted">Inquiry</span>
          </h2>
          <p className="text-text-muted text-sm sm:text-lg lg:text-xl mb-10 sm:mb-16 max-w-3xl mx-auto leading-relaxed font-medium">
            정확한 규격, 원하는 납기, 경쟁력 있는 가격. <br />
            전문 매니저가 직접 최적의 솔루션을 제안 드립니다.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
            <Link href="/quote" className="btn-modern-primary text-sm sm:text-xl px-8 sm:px-12 border border-white">
              GET A QUOTE
            </Link>
            <Link href="/contact" className="btn-modern-outline text-sm sm:text-xl px-8 sm:px-12 border border-white/20">
              CONTACT SALES
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
