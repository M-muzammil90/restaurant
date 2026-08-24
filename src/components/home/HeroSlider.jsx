// src/components/home/HeroSlider.jsx

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Navigation,
  Pagination,
  A11y,
  EffectFade,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import { heroSlides } from "../../data/heroData";

const HeroSlider = () => {
  return (
    <section className="bg-white px-2 pt-2 sm:px-4 sm:pt-4 lg:px-6 lg:pt-1">
      <div
        className="
          relative mx-auto w-full max-w-[1800px]
          overflow-hidden
          rounded-[18px]
          sm:rounded-[22px]
          lg:rounded-[28px]
        "
      >
        <Swiper
          modules={[
            Autoplay,
            Navigation,
            Pagination,
            EffectFade,
            A11y,
          ]}
          effect="fade"
          fadeEffect={{
            crossFade: true,
          }}
          speed={700}
          loop={heroSlides.length > 1}
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          navigation={{
            prevEl: ".hero-prev",
            nextEl: ".hero-next",
          }}
          pagination={{
            clickable: true,
            el: ".hero-pagination",
          }}
          className="hero-swiper"
        >
          {heroSlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative flex w-full items-center justify-center overflow-hidden bg-white">

                {/* Desktop */}
                <img
                  src={slide.image}
                  alt={slide.alt || "Promotional banner"}
                  className="
                    hidden
                    w-full
                    h-[460px]
                    object-cover
                    lg:block
                  "
                />

                {/* Mobile */}
                <img
                  src={slide.mobileImage || slide.image}
                  alt={slide.alt || "Promotional banner"}
                  className="
                    block
                    w-full
                    h-[220px]
                    object-cover
                    lg:hidden
                  "
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* LEFT ARROW */}
        <button
          type="button"
          className="
            hero-prev
            absolute
            left-3
            top-1/2
            z-20
            flex
            h-9
            w-9
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-white/60
            bg-white/85
            text-[#ed1c24]
            shadow-md
            backdrop-blur-sm
            transition-all
            duration-200
            hover:scale-110
            hover:bg-white
            sm:left-5
            sm:h-11
            sm:w-11
            lg:left-6
            lg:h-12
            lg:w-12
          "
          aria-label="Previous banner"
        >
          <ChevronLeft
            size={20}
            strokeWidth={2.5}
          />
        </button>

        {/* RIGHT ARROW */}
        <button
          type="button"
          className="
            hero-next
            absolute
            right-3
            top-1/2
            z-20
            flex
            h-9
            w-9
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-white/60
            bg-white/85
            text-[#ed1c24]
            shadow-md
            backdrop-blur-sm
            transition-all
            duration-200
            hover:scale-110
            hover:bg-white
            sm:right-5
            sm:h-11
            sm:w-11
            lg:right-6
            lg:h-12
            lg:w-12
          "
          aria-label="Next banner"
        >
          <ChevronRight
            size={20}
            strokeWidth={2.5}
          />
        </button>

        {/* DOTS */}
        <div
          className="
            hero-pagination
            absolute
            bottom-2
            left-1/2
            z-20
            flex
            -translate-x-1/2
            items-center
            justify-center
            gap-1.5
            sm:bottom-3
          "
        />
      </div>
    </section>
  );
};

export default HeroSlider;