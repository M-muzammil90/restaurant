// ─── FoodCard ─────────────────────────────────────────────────────────────────
import { Link } from 'react-router-dom'
import { Heart, Plus, Check, ShoppingCart } from 'lucide-react'
import Rating from '../common/Rating'
import Badge from '../common/Badge'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useToast } from '../common/Toast'
import { formatPrice, truncate } from '../../utils'

export default function FoodCard({ food }) {
  const { addItem, isInCart } = useCart()
  const { toggle, isWishlisted } = useWishlist()
  const toast = useToast()

  const inCart      = isInCart(food.id)
  const wishlisted  = isWishlisted(food.id)

  const handleAdd = (e) => {
    e.preventDefault()
    addItem(food)
    toast(`${food.name} added to cart`, 'success')
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    toggle(food)
    toast(wishlisted ? 'Removed from wishlist' : `${food.name} saved to wishlist`, wishlisted ? 'info' : 'success')
  }

  return (
    <article className="group bg-surface rounded-2xl overflow-hidden shadow-sm border border-border card-hover">
      {/* Image */}
      <Link to={`/menu/${food.id}`} className="block relative overflow-hidden aspect-[4/3]">
        <img
          src={food.image}
          alt={food.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {food.isNew     && <Badge variant="new">New</Badge>}
          {food.isPopular && <Badge variant="dark">🔥 Popular</Badge>}
          {food.originalPrice && (
            <Badge variant="error">
              -{Math.round(((food.originalPrice - food.price) / food.originalPrice) * 100)}%
            </Badge>
          )}
        </div>
        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-smooth ${
            wishlisted
              ? 'bg-red-500 text-white'
              : 'bg-white/90 text-text-muted hover:text-red-500 hover:bg-white'
          }`}
        >
          <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>
      </Link>

      {/* Body */}
      <div className="p-4">
        {/* Category */}
        <span className="text-xs font-semibold text-primary uppercase tracking-wider">
          {food.categoryLabel}
        </span>

        {/* Name */}
        <Link to={`/menu/${food.id}`}>
          <h3 className="mt-1 text-base font-semibold text-secondary leading-snug hover:text-primary transition-smooth line-clamp-1">
            {food.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="mt-1 text-xs text-text-muted leading-relaxed line-clamp-2">
          {truncate(food.description, 80)}
        </p>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-2">
          <Rating value={food.rating} size={12} />
          <span className="text-xs text-text-muted">{food.rating} ({food.reviews})</span>
        </div>

        {/* Price + Add */}
        <div className="mt-3 flex items-center justify-between gap-2">
          <div>
            <span className="text-base font-bold text-secondary">{formatPrice(food.price)}</span>
            {food.originalPrice && (
              <span className="ml-2 text-xs text-text-muted line-through">{formatPrice(food.originalPrice)}</span>
            )}
          </div>
          <button
            onClick={handleAdd}
            aria-label={inCart ? 'Already in cart' : `Add ${food.name} to cart`}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-smooth ${
              inCart
                ? 'bg-green-500 text-white cursor-default'
                : 'bg-primary text-white hover:bg-primary-dark active:scale-95'
            }`}
          >
            {inCart ? <Check size={14} /> : <Plus size={14} />}
            {inCart ? 'Added' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  )
}

// ─── Skeleton FoodCard ────────────────────────────────────────────────────────
export function FoodCardSkeleton() {
  return (
    <div className="bg-surface rounded-2xl overflow-hidden border border-border">
      <div className="aspect-[4/3] skeleton" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-16 skeleton rounded-full" />
        <div className="h-4 w-3/4 skeleton rounded-full" />
        <div className="h-3 w-full skeleton rounded-full" />
        <div className="h-3 w-2/3 skeleton rounded-full" />
        <div className="flex justify-between mt-2">
          <div className="h-5 w-20 skeleton rounded-full" />
          <div className="h-8 w-16 skeleton rounded-lg" />
        </div>
      </div>
    </div>
  )
}
