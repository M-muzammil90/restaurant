// ─── Featured Dishes Section ──────────────────────────────────────────────────
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { foodData } from '../../../data/mockData'
import FoodCard from '../../../components/food/FoodCard'
import SectionHeading from '../../../components/common/SectionHeading'
import Container from '../../../components/common/Container'

export default function FeaturedDishesSection() {
  const featured = foodData.filter((f) => f.isFeatured).slice(0, 8)

  return (
    <section className="section-py bg-bg" aria-labelledby="featured-heading">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <SectionHeading
            eyebrow="Signature Dishes"
            title="Chef's Selection"
            subtitle="Handpicked by our culinary team — the dishes that define Lahori Darbar."
            id="featured-heading"
          />
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold hover:gap-3 transition-all shrink-0"
          >
            Full Menu <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featured.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </Container>
    </section>
  )
}
