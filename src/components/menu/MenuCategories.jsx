// src/components/menu/MenuCategories.jsx

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation } from "swiper/modules";
import {
  Utensils,
  Beef,
  Pizza,
  Drumstick,
  Sandwich,
  Cake,
  Coffee,
  Wine,
  Salad,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";

import Container from "../common/Container";

/* ============================================================
   ICON MAP & DEFAULT DATA
============================================================ */

const ICON_MAP = {
  All: Utensils,
  Burgers: Beef,
  Pizza: Pizza,
  Chicken: Drumstick,
  Rolls: Sandwich,
  Wings: Drumstick,
  Desserts: Cake,
  Shakes: Coffee,
  Drinks: Wine,
  Snacks: Salad,
  Deals: Sparkles,
};

const DEFAULT_CATEGORIES = [
  { id: "all", name: "All", count: 48 },
  { id: "burgers", name: "Burgers", count: 12 },
  { id: "pizza", name: "Pizza", count: 8 },
  { id: "chicken", name: "Chicken", count: 7 },
  { id: "rolls", name: "Rolls", count: 6 },
  { id: "wings", name: "Wings", count: 5 },
  { id: "desserts", name: "Desserts", count: 4 },
  { id: "shakes", name: "Shakes", count: 3 },
  { id: "drinks", name: "Drinks", count: 3 },
];

/* ============================================================
   MAIN COMPONENT
============================================================ */

const MenuCategories = ({
  categories = [],
  activeCategory = "All",
  onCategoryChange,
}) => {
  const [swiperInstance, setSwiperInstance] = useState(null);

  const categoryList =
    categories.length > 0 ? categories : DEFAULT_CATEGORIES;

  return (
    <section className="relative border-b border-[#f3e8e5] bg-[#fffaf7] py-6 sm:py-8">
      <Container>
        {/* =====================================================
            HEADER SECTION & NAVIGATION CONTROLS
        ====================================================== */}
        <div className="mb-5 flex items-end justify-between">
          <div>
            <div className="mb-1 inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#ed1c24]" />
              <span className="font-poppins text-[10px] font-black uppercase tracking-widest text-[#ed1c24]">
                Browse Categories
              </span>
            </div>
            <h2 className="font-poppins text-2xl font-extrabold tracking-tight text-[#171717] sm:text-3xl">
              What are you <span className="text-[#ed1c24]">craving?</span>
            </h2>
          </div>

          {/* CUSTOM SLIDER BUTTONS */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              aria-label="Previous Categories"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 shadow-sm transition-all duration-200 hover:border-[#ed1c24] hover:bg-[#ed1c24] hover:text-white hover:shadow-md hover:shadow-[#ed1c24]/20 active:scale-95"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              aria-label="Next Categories"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 shadow-sm transition-all duration-200 hover:border-[#ed1c24] hover:bg-[#ed1c24] hover:text-white hover:shadow-md hover:shadow-[#ed1c24]/20 active:scale-95"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* =====================================================
            SWIPER CATEGORY SLIDER
        ====================================================== */}
        <div className="relative w-full">
          <Swiper
            modules={[FreeMode, Navigation]}
            onSwiper={setSwiperInstance}
            freeMode={{ enabled: true, sticky: false }}
            grabCursor={true}
            slidesPerView="auto"
            spaceBetween={12}
            className="!py-2 w-full"
          >
            {categoryList.map((category) => {
              const Icon = ICON_MAP[category.name] || Utensils;
              const isActive =
                activeCategory?.toLowerCase() === category.name.toLowerCase();

              return (
                <SwiperSlide
                  key={category.id || category.name}
                  className="!w-auto"
                >
                  <button
                    type="button"
                    onClick={() => onCategoryChange?.(category.name)}
                    aria-pressed={isActive}
                    className={`
                      group relative flex items-center gap-3 rounded-xl border px-4 py-2.5 text-left transition-all duration-300 active:scale-95
                      ${
                        isActive
                          ? "border-[#ed1c24] bg-[#ed1c24] text-white shadow-md shadow-[#ed1c24]/20"
                          : "border-[#e3d8d4] bg-white text-[#171717] hover:border-[#ed1c24]/40 hover:bg-[#fff5f5] hover:shadow-sm"
                      }
                    `}
                  >
                    {/* Icon Box */}
                    <span
                      className={`
                        flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-300
                        ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-[#fff0f0] text-[#ed1c24] group-hover:bg-[#ed1c24] group-hover:text-white"
                        }
                      `}
                    >
                      <Icon size={16} strokeWidth={2.2} />
                    </span>

                    {/* Title & Item Count */}
                    <div className="flex flex-col">
                      <span
                        className={`font-poppins text-xs font-bold leading-none ${
                          isActive ? "text-white" : "text-[#171717]"
                        }`}
                      >
                        {category.name}
                      </span>

                      {category.count !== undefined && (
                        <span
                          className={`mt-1 font-poppins text-[10px] font-medium leading-none ${
                            isActive ? "text-white/80" : "text-gray-500"
                          }`}
                        >
                          {category.count} items
                        </span>
                      )}
                    </div>

                    {/* Active Indicator Dot */}
                    {isActive && (
                      <span className="absolute -right-1 -top-1 flex h-3 w-3">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                        <span className="relative inline-flex h-3 w-3 rounded-full bg-white" />
                      </span>
                    )}
                  </button>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </Container>
    </section>
  );
};

export default MenuCategories;