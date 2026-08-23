// ─── Chef Special Section ─────────────────────────────────────────────────────
import { ShoppingCart, ChefHat } from 'lucide-react'
import Container from '../../../components/common/Container'
import Button from '../../../components/common/Button'
import { useCart } from '../../../context/CartContext'
import { useToast } from '../../../components/common/Toast'
import { formatPrice } from '../../../utils'

const chefSpecial = {
  id: 11,
  name: 'BBQ Mix Platter',
  label: 'Chef\'s Signature',
  chef: 'Ustad Manzoor Hussain',
  description:
    'The crown jewel of our menu — a showstopper platter featuring our legendary seekh kebab, malai boti, chicken tikka, and lamb chops, served sizzling on an authentic iron tawa with mint raita and freshly baked naan.',
  price: 2800,
  originalPrice: 3500,
  image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=900&q=85',
  ingredients: ['Seekh Kebab', 'Malai Boti', 'Chicken Tikka', 'Lamb Chops', 'Mint Raita', 'Fresh Naan'],
  serves: '3–4 persons',
}

export default function ChefSpecialSection() {
  const { addItem, isInCart } = useCart()
  const toast = useToast()

  const handleAdd = () => {
    addItem({ ...chefSpecial, categoryLabel: 'BBQ' })
    toast('BBQ Mix Platter added to cart!', 'success')
  }

  return (
    <section className="section-py bg-bg-dark relative overflow-hidden" aria-labelledby="chef-special-heading">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(200,146,42,0.5) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="aspect-square rounded-3xl overflow-hidden">
              <img
                src={chefSpecial.image}
                alt={chefSpecial.name}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Price badge */}
            <div className="absolute -top-4 -right-4 sm:-top-5 sm:-right-5 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-primary flex flex-col items-center justify-center text-white shadow-lg">
              <span className="text-[10px] font-medium opacity-80 leading-none">From</span>
              <span className="font-display font-bold text-lg sm:text-xl leading-tight">Rs.{(chefSpecial.price/1000).toFixed(1)}k</span>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-4">
              <ChefHat size={18} className="text-primary" />
              <span className="text-primary text-xs font-semibold tracking-widest uppercase">
                {chefSpecial.label}
              </span>
            </div>

            <h2 id="chef-special-heading" className="font-display font-bold text-section text-white leading-tight">
              {chefSpecial.name}
            </h2>

            <p className="mt-2 text-white/50 text-sm">
              by <span className="text-primary font-medium">{chefSpecial.chef}</span>
            </p>

            <p className="mt-5 text-white/70 leading-relaxed">
              {chefSpecial.description}
            </p>

            {/* Ingredients */}
            <div className="mt-6">
              <p className="text-white/40 text-xs uppercase tracking-widest mb-3">Includes</p>
              <div className="flex flex-wrap gap-2">
                {chefSpecial.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="text-xs text-white/70 border border-white/10 px-3 py-1 rounded-full bg-white/5"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Serves */}
            <p className="mt-4 text-white/40 text-sm">Serves {chefSpecial.serves}</p>

            {/* Price + CTA */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <div>
                <span className="font-display text-3xl font-bold text-white">
                  {formatPrice(chefSpecial.price)}
                </span>
                <span className="ml-3 text-white/40 text-sm line-through">
                  {formatPrice(chefSpecial.originalPrice)}
                </span>
              </div>
              <Button
                variant="primary"
                size="lg"
                leftIcon={<ShoppingCart size={18} />}
                onClick={handleAdd}
                disabled={isInCart(chefSpecial.id)}
              >
                {isInCart(chefSpecial.id) ? 'In Cart' : 'Order This Dish'}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
