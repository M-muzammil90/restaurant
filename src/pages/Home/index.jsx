// ─── Home Page ────────────────────────────────────────────────────────────────
import HeroSection           from './sections/HeroSection'
import CategoriesSection     from './sections/CategoriesSection'
import FeaturedDishesSection from './sections/FeaturedDishesSection'
import DealsSection          from './sections/DealsSection'
import AboutSection          from './sections/AboutSection'
import ChefSpecialSection    from './sections/ChefSpecialSection'
import WhyChooseSection      from './sections/WhyChooseSection'
import ExperienceSection     from './sections/ExperienceSection'
import ReviewsSection        from './sections/ReviewsSection'
import LocationsPreview      from './sections/LocationsPreview'
import GalleryPreview        from './sections/GalleryPreview'
import ReservationCTA        from './sections/ReservationCTA'

export default function Home() {
  return (
    <div>
      <HeroSection />
      <CategoriesSection />
      <FeaturedDishesSection />
      <DealsSection />
      <AboutSection />
      <ChefSpecialSection />
      <WhyChooseSection />
      <ExperienceSection />
      <ReviewsSection />
      <LocationsPreview />
      <GalleryPreview />
      <ReservationCTA />
    </div>
  )
}
