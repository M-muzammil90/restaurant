// src/components/home/ProductSlider.jsx

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";

const ProductCarousel = ({ products = [] }) => {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (!sliderRef.current) return;

    const amount = sliderRef.current.clientWidth * 0.85;

    sliderRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  if (!products.length) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-6 py-10 text-center text-sm text-gray-400">
        Products coming soon...
      </div>
    );
  }

  return (
    <div className="relative">

      {/* LEFT */}
      <button
        type="button"
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 z-20 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#ed1c24] shadow-lg ring-1 ring-gray-100 transition hover:scale-110 hover:bg-[#ed1c24] hover:text-white lg:flex"
        aria-label="Previous products"
      >
        <ChevronLeft size={21} />
      </button>

      {/* SLIDER */}
      <div
        ref={sliderRef}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-1 pb-4 scrollbar-hide sm:gap-4 lg:gap-5"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[72%] shrink-0 snap-start sm:w-[47%] md:w-[31.5%] lg:w-[23.5%]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* RIGHT */}
      <button
        type="button"
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 z-20 hidden h-11 w-11 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#ed1c24] shadow-lg ring-1 ring-gray-100 transition hover:scale-110 hover:bg-[#ed1c24] hover:text-white lg:flex"
        aria-label="Next products"
      >
        <ChevronRight size={21} />
      </button>
    </div>
  );
};

export default ProductCarousel;