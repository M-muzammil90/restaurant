import { ShoppingCart, Star } from 'lucide-react'

export default function ProductCard({ product }) {
  return (
    <article className="group w-full overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
      
      {/* Product Image */}
      <div className="relative aspect-square bg-primary overflow-hidden">
        
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-primary">
            {product.badge}
          </span>
        )}

        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        <button
          type="button"
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary shadow-md hover:bg-primary hover:text-white transition-all duration-200"
        >
          <ShoppingCart size={18} />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="line-clamp-2 min-h-[42px] text-sm font-bold text-gray-900">
          {product.name}
        </h3>

        <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
          <Star
            size={13}
            fill="currentColor"
            className="text-yellow-500"
          />

          <span>{product.rating}</span>

          <span>({product.reviews})</span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-base font-extrabold text-primary">
            Rs. {product.price}
          </span>

          {product.oldPrice && (
            <span className="text-xs text-gray-400 line-through">
              Rs. {product.oldPrice}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}