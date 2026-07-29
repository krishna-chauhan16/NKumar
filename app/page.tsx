import { BestsellersCarousel } from '@/components/store/bestsellers-carousel'
import { BrandSection } from '@/components/store/brand-section'
import { CategorySection } from '@/components/store/category-section'
import { FeaturedProducts } from '@/components/store/featured-products'
import { HeroCarousel } from '@/components/store/hero-carousel'
import { InstagramStrip } from '@/components/store/instagram-strip'
import { Testimonials } from '@/components/store/testimonials'
import { WhyChooseUs } from '@/components/store/why-choose-us'

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <BrandSection />
      <CategorySection />
      <FeaturedProducts />
      <WhyChooseUs />
      <BestsellersCarousel />
      <Testimonials />
      <InstagramStrip />
    </>
  )
}
