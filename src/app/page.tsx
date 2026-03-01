import HeroSection from '@/components/home/HeroSection'
import CategoryGrid from '@/components/home/CategoryGrid'
import BestSellers from '@/components/home/BestSellers'
import TrustSection from '@/components/home/TrustSection'
import B2BCtaSection from '@/components/home/B2BCtaSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryGrid />
      <BestSellers />
      <TrustSection />
      <B2BCtaSection />
    </>
  )
}
