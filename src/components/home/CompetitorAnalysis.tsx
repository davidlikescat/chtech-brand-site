'use client'

const competitors = [
    {
        name: 'A사 (기존 도매)',
        delivery: '2-3일',
        price: '시장가',
        inventory: '전화 문의',
        digital: '미지원',
    },
    {
        name: 'CH TECH',
        delivery: '당일/익일',
        price: '최적가 제안',
        inventory: '실시간 확인',
        digital: '플랫폼 지원',
        highlight: true,
    },
    {
        name: 'B사 (지역 소매)',
        delivery: '1-2일',
        price: '높음',
        inventory: '제한적',
        digital: '미지원',
    },
]

export default function CompetitorAnalysis() {
    return (
        <section className="py-24 relative overflow-hidden bg-bg-main">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-3xl lg:text-5xl font-black tracking-tighter text-white mb-6 uppercase">
                        경쟁력 <span className="text-text-muted">비교</span>
                    </h2>
                    <p className="text-text-muted text-lg max-w-2xl mx-auto font-medium">
                        기존의 불투명한 유통 구조를 혁신합니다. <br />
                        데이터 기반의 물류 시스템으로 압도적 효율을 제공합니다.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {competitors.map((comp) => (
                        <div
                            key={comp.name}
                            className={`glass-card relative overflow-hidden transition-all duration-500 hover:scale-[1.02] ${comp.highlight ? 'ring-2 ring-white border-white bg-white/5' : 'border-white/5'
                                }`}
                        >
                            {comp.highlight && (
                                <div className="absolute top-0 right-0 bg-white text-black text-[10px] font-black px-4 py-1.5 rounded-bl-lg uppercase tracking-tighter">
                                    Best Choice
                                </div>
                            )}

                            <h3 className={`text-xl font-black mb-8 pt-2 ${comp.highlight ? 'text-white' : 'text-text-muted'}`}>
                                {comp.name}
                            </h3>

                            <div className="space-y-6">
                                <div className="flex justify-between items-center pb-4 border-b border-white/5">
                                    <span className="text-text-muted text-xs font-bold uppercase tracking-wider">배송 속도</span>
                                    <span className={`font-black ${comp.highlight ? 'text-white' : 'text-text-muted'}`}>
                                        {comp.delivery}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-white/5">
                                    <span className="text-text-muted text-xs font-bold uppercase tracking-wider">가격 경쟁력</span>
                                    <span className="text-white font-black">{comp.price}</span>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-white/5">
                                    <span className="text-text-muted text-xs font-bold uppercase tracking-wider">재고 확인</span>
                                    <span className="text-white font-black">{comp.inventory}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-text-muted text-xs font-bold uppercase tracking-wider">디지털 솔루션</span>
                                    <span className={`font-black ${comp.digital === '플랫폼 지원' ? 'text-white' : 'text-text-muted/50'}`}>
                                        {comp.digital}
                                    </span>
                                </div>
                            </div>

                            {comp.highlight && (
                                <div className="mt-10 bg-white p-6 rounded-xl text-xs text-black font-black leading-relaxed tracking-tight">
                                    CH TECH INTEGRATED LOGISTICS SYSTEM
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
