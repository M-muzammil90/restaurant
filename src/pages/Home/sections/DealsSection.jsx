// ─── Deals Section (Home preview) ────────────────────────────────────────────
import { Link } from 'react-router-dom'
import { Tag, ArrowRight, Users } from 'lucide-react'
import { dealsData } from '../../../data/mockData'
import SectionHeading from '../../../components/common/SectionHeading'
import Container from '../../../components/common/Container'
import { formatPrice } from '../../../utils'
import { useCart } from '../../../context/CartContext'
import { useToast } from '../../../components/common/Toast'

function DealCard({ deal }) {
  const { addItem } = useCart()
  const toast = useToast()

  const handleAdd = () => {
    addItem({
      id: `deal-${deal.id}`,
      name: deal.title,
      price: deal.discountedPrice,
      image: deal.image,
      categoryLabel: 'Deal',
    })
    toast(`${deal.title} added to cart!`, 'success')
  }

  return (
    <article className="group relative bg-surface rounded-2xl overflow-hidden shadow-sm border border-border card-hover">
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={deal.image}
          alt={deal.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 to-transparent" />

        {/* Badge */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1 bg-primary text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            <Tag size={11} />
            {deal.discount}% OFF
          </span>
        </div>

        {/* Category label */}
        <div className="absolute top-3 right-3">
          <span className="bg-secondary/70 text-white text-[10px] font-medium px-2 py-1 rounded-md backdrop-blur-sm">
            {deal.badge}
          </span>
        </div>

        {/* Bottom overlay content */}
        <div className="absolute bottom-3 left-3 right-3">
          <div className="flex items-center gap-2 text-white/70 text-xs">
            <Users size={12} />
            <span>Serves {deal.serves}</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="font-display font-bold text-lg text-secondary leading-tight">{deal.title}</h3>
        <p className="text-xs text-text-muted mt-1 line-clamp-2 leading-relaxed">{deal.description}</p>

        {/* Items list */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {deal.items.slice(0, 3).map((item) => (
            <span key={item} className="text-[10px] bg-surface-alt text-text-muted px-2 py-0.5 rounded-full border border-border">
              {item}
            </span>
          ))}
          {deal.items.length > 3 && (
            <span className="text-[10px] text-primary font-medium">+{deal.items.length - 3} more</span>
          )}
        </div>

        {/* Price + CTA */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div>
            <span className="text-xl font-bold text-secondary">{formatPrice(deal.discountedPrice)}</span>
            <span className="ml-2 text-sm text-text-muted line-through">{formatPrice(deal.originalPrice)}</span>
          </div>
          <button
            onClick={handleAdd}
            className="shrink-0 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-dark active:scale-95 transition-smooth"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default function DealsSection() {
  const preview = dealsData.slice(0, 3)

  return (
    <section className="section-py bg-surface-alt" aria-labelledby="deals-heading">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <SectionHeading
            eyebrow="Special Offers"
            title="Unbeatable Deals"
            subtitle="Extraordinary meals at extraordinary value. Limited-time offers for you and your family."
          />
          <Link
            to="/deals"
            className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold hover:gap-3 transition-all shrink-0"
          >
            All Deals <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {preview.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      </Container>
    </section>
  )
}
