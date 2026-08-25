// src/components/layout/CategorySlider.jsx

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

import Container from "../common/Container";
import CategoryCard from "./CategoryCard";

const CategorySlider = ({ categories = [], activeCategory, onSelectCategory }) => {
  const [swiperInstance, setSwiperInstance] = useState(null);

  if (!categories || categories.length === 0) return null;

  return (
    <section className="w-full py-6 bg-gradient-to-b from-[#fffaf7] to-white">
      <Container>
        {/* HEADER & NAVIGATION CONTROLS */}
        <div className="mb-5 flex items-end justify-between border-b border-gray-100 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#ed1c24]/10 text-[#ed1c24]">
                <Sparkles size={14} />
              </span>
              <h2 className="font-poppins text-xl font-black tracking-tight text-[#171717] sm:text-2xl">
                Explore Categories
              </h2>
            </div>
            <p className="mt-1 font-poppins text-xs font-medium text-gray-400">
              Pick your favorite category to filter delicious items
            </p>
          </div>

          {/* CUSTOM NAVIGATION BUTTONS */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              aria-label="Previous Category"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 shadow-sm transition-all duration-200 hover:border-[#ed1c24] hover:bg-[#ed1c24] hover:text-white hover:shadow-md hover:shadow-[#ed1c24]/20 active:scale-95 disabled:opacity-30"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              aria-label="Next Category"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 shadow-sm transition-all duration-200 hover:border-[#ed1c24] hover:bg-[#ed1c24] hover:text-white hover:shadow-md hover:shadow-[#ed1c24]/20 active:scale-95 disabled:opacity-30"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* SWIPER CAROUSEL */}
        <div className="relative w-full">
          <Swiper
            modules={[Navigation, FreeMode, Autoplay]}
            onSwiper={setSwiperInstance}
            freeMode={{ enabled: true, sticky: false }}
            grabCursor={true}
            slidesPerView="auto"
            spaceBetween={14}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              320: { spaceBetween: 10 },
              640: { spaceBetween: 14 },
              1024: { spaceBetween: 16 },
            }}
            className="!py-2 w-full"
          >
            {categories.map((item, idx) => (
              <SwiperSlide key={item.id || item.name || idx} className="!w-auto">
                <CategoryCard
                  category={item}
                  active={
                    activeCategory?.name === item.name ||
                    activeCategory?.id === item.id
                  }
                  onClick={onSelectCategory}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
};

export default CategorySlider;