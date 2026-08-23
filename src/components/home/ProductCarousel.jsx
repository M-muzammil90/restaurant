import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import ProductCard from './ProductCard'

export default function ProductCarousel({ products }) {
  const sliderRef = useRef(null)

  const scroll = (direction) => {
    if (!sliderRef.current) return

    const amount = direction === 'next' ? 320 : -320

    sliderRef.current.scrollBy({
      left: amount,
      behavior: 'smooth',
    })
  }

  return (
    <div className="relative group">
      
      {/* Left Button */}
      <button
        type="button"
        onClick={() => scroll('prev')}
        aria-label="Previous products"
        className="absolute left-0 top-1/2 z-20 hidden -translate-y-1/2 -translate-x-1/2 h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg border border-gray-100 text-gray-800 hover:bg-primary hover:text-white transition-all md:flex opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Products */}
      <div
        ref={sliderRef}
        className="flex gap-4 overflow-x-auto scroll-smooth pb-4 scrollbar-hide snap-x snap-mandatory"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="min-w-[220px] sm:min-w-[240px] lg:min-w-[260px] snap-start"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Right Button */}
      <button
        type="button"
        onClick={() => scroll('next')}
        aria-label="Next products"
        className="absolute right-0 top-1/2 z-20 hidden -translate-y-1/2 translate-x-1/2 h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg border border-gray-100 text-gray-800 hover:bg-primary hover:text-white transition-all md:flex opacity-0 group-hover:opacity-100"
      >
        <ChevronRight size={20} />
      </button>

    </div>
  )
}