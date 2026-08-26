// src/components/layout/CategorySlider.jsx

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Autoplay } from "swiper/modules";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import "swiper/css";

import Container from "../common/Container";
import CategoryCard from "./CategoryCard";

const CategorySlider = ({
  categories = [],
  activeCategory,
  onSelectCategory,
}) => {
  const [swiperInstance, setSwiperInstance] = useState(null);

  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-gradient-to-b
        from-[#fffaf7]
        via-white
        to-white
        py-8
        sm:py-10
        lg:py-12
      "
    >
      {/* =====================================================
          BACKGROUND DECORATIONS
      ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          -left-32
          top-10
          h-64
          w-64
          rounded-full
          bg-[#ed1c24]/[0.035]
          blur-3xl
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-32
          bottom-0
          h-72
          w-72
          rounded-full
          bg-[#f2b705]/[0.045]
          blur-3xl
        "
      />

      <Container>
        {/* =================================================
            HEADER
        ================================================== */}

        <div
          className="
            relative
            z-10
            mb-6
            flex
            items-end
            justify-between
            gap-5
          "
        >
          {/* LEFT */}

          <div className="min-w-0">
            {/* Eyebrow */}

            <div className="mb-2 flex items-center gap-2.5">
              <span
                className="
                  flex
                  h-7
                  w-7
                  items-center
                  justify-center
                  rounded-lg
                  bg-[#ed1c24]
                  text-white
                  shadow-sm
                  shadow-[#ed1c24]/20
                "
              >
                <Sparkles
                  size={13}
                  strokeWidth={2.5}
                />
              </span>

              <span
                className="
                  font-poppins
                  text-[10px]
                  font-extrabold
                  uppercase
                  tracking-[0.18em]
                  text-[#ed1c24]
                  sm:text-[11px]
                "
              >
                Freshly Made
              </span>
            </div>

            {/* Heading */}

            <h2
              className="
                font-poppins
                text-2xl
                font-black
                leading-tight
                tracking-tight
                text-[#171717]
                sm:text-3xl
                lg:text-[34px]
              "
            >
              Explore{" "}
              <span className="text-[#ed1c24]">
                Categories
              </span>
            </h2>

            {/* Description */}

            <p
              className="
                mt-1.5
                max-w-lg
                font-poppins
                text-[10px]
                font-medium
                leading-relaxed
                text-gray-400
                sm:text-xs
              "
            >
              Find your favorite food and discover
              something delicious today.
            </p>
          </div>

          {/* =================================================
              DESKTOP CONTROLS
          ================================================== */}

          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            {/* Previous */}

            <button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              aria-label="Previous categories"
              className="
                group
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                border
                border-gray-200
                bg-white
                text-gray-600
                shadow-sm
                transition-all
                duration-300
                hover:-translate-x-0.5
                hover:border-[#ed1c24]
                hover:bg-[#ed1c24]
                hover:text-white
                hover:shadow-lg
                hover:shadow-[#ed1c24]/15
                active:scale-95
              "
            >
              <ChevronLeft
                size={18}
                strokeWidth={2.5}
                className="
                  transition-transform
                  duration-200
                  group-hover:-translate-x-0.5
                "
              />
            </button>

            {/* Next */}

            <button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              aria-label="Next categories"
              className="
                group
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                bg-[#ed1c24]
                text-white
                shadow-md
                shadow-[#ed1c24]/20
                transition-all
                duration-300
                hover:translate-x-0.5
                hover:bg-[#c91017]
                hover:shadow-lg
                hover:shadow-[#ed1c24]/25
                active:scale-95
              "
            >
              <ChevronRight
                size={18}
                strokeWidth={2.5}
                className="
                  transition-transform
                  duration-200
                  group-hover:translate-x-0.5
                "
              />
            </button>
          </div>
        </div>

        {/* =================================================
            CATEGORY CAROUSEL
        ================================================== */}

        <div className="relative z-10">
          {/* LEFT FADE */}

          <div
            className="
              pointer-events-none
              absolute
              -left-1
              top-0
              z-20
              h-full
              w-8
              bg-gradient-to-r
              from-[#fffaf7]
              to-transparent
              sm:w-12
            "
          />

          {/* RIGHT FADE */}

          <div
            className="
              pointer-events-none
              absolute
              -right-1
              top-0
              z-20
              h-full
              w-8
              bg-gradient-to-l
              from-white
              to-transparent
              sm:w-12
            "
          />

          <Swiper
            modules={[FreeMode, Autoplay]}
            onSwiper={setSwiperInstance}
            slidesPerView="auto"
            spaceBetween={12}
            freeMode={{
              enabled: true,
              sticky: true,
            }}
            grabCursor={true}
            resistance={true}
            resistanceRatio={0.7}
            watchOverflow={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              320: {
                spaceBetween: 10,
              },

              480: {
                spaceBetween: 12,
              },

              640: {
                spaceBetween: 14,
              },

              1024: {
                spaceBetween: 16,
              },

              1280: {
                spaceBetween: 18,
              },
            }}
            className="!overflow-visible !py-2"
          >
            {categories.map((item, index) => {
              const isActive =
                activeCategory?.name === item.name ||
                activeCategory?.id === item.id;

              return (
                <SwiperSlide
                  key={
                    item.id ||
                    item._id ||
                    item.name ||
                    index
                  }
                  className="!w-auto"
                >
                  <CategoryCard
                    category={item}
                    active={isActive}
                    onClick={onSelectCategory}
                  />
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        {/* =================================================
            BOTTOM INFO
        ================================================== */}

        <div
          className="
            mt-5
            flex
            items-center
            justify-between
            border-t
            border-gray-100
            pt-4
          "
        >
          {/* Active category */}

          <div className="flex min-w-0 items-center gap-2">
            <span
              className="
                h-1.5
                w-1.5
                shrink-0
                rounded-full
                bg-[#ed1c24]
              "
            />

            <p
              className="
                truncate
                font-poppins
                text-[9px]
                font-semibold
                text-gray-400
                sm:text-[10px]
              "
            >
              {activeCategory?.name
                ? `Browsing ${activeCategory.name}`
                : "Explore our delicious menu"}
            </p>
          </div>

          {/* Category count */}

          <div
            className="
              flex
              shrink-0
              items-center
              gap-1.5
              font-poppins
              text-[9px]
              font-bold
              text-gray-400
              sm:text-[10px]
            "
          >
            <span>
              {categories.length} Categories
            </span>

            <ArrowRight
              size={11}
              className="text-[#ed1c24]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CategorySlider;