import HeroSection from '@/components/home/HeroSection'
import CategoryGrid from '@/components/home/CategoryGrid'
import BestSellers from '@/components/home/BestSellers'
import CompetitorAnalysis from '@/components/home/CompetitorAnalysis'
import TrustSection from '@/components/home/TrustSection'
import B2BCtaSection from '@/components/home/B2BCtaSection'

export default function HomePage() {
  return (
    <div className="bg-bg-main overflow-hidden">
      <HeroSection />
      <CategoryGrid />
      <CompetitorAnalysis />
      <BestSellers />
      <TrustSection />
      <B2BCtaSection />
    </div>
  )
}
