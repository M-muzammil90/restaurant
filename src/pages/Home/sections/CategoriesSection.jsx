// ─── Categories Section ───────────────────────────────────────────────────────
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { categoryData } from '../../../data/mockData'
import SectionHeading from '../../../components/common/SectionHeading'
import Container from '../../../components/common/Container'

export default function CategoriesSection() {
  return (
    <section className="section-py bg-surface-alt" aria-labelledby="categories-heading">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <SectionHeading
            eyebrow="Explore by Category"
            title="What Are You Craving?"
            id="categories-heading"
          />
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold hover:gap-3 transition-all shrink-0"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categoryData.map((cat) => (
            <Link
              key={cat.id}
              to={`/menu?category=${cat.id}`}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer card-hover"
              aria-label={`Browse ${cat.name} — ${cat.itemCount} items`}
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/85 via-secondary/30 to-transparent" />
              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-semibold text-sm leading-tight">{cat.name}</p>
                <p className="text-white/60 text-xs mt-0.5">{cat.label}</p>
                <p className="text-primary text-[10px] font-medium mt-1">{cat.itemCount} items</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
