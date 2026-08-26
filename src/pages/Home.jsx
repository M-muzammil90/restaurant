// src/pages/Home.jsx

import { useState } from "react";
import { Link } from "react-router-dom";

import HeroSlider from "../components/home/HeroSlider";
import CategorySlider from "../components/home/CategorySlider";
import PopularSection from "../components/home/PopularSection";
import ProductSection from "../components/home/ProductSection";
import PromotionSection from "../components/home/PromotionSection";
import WhyChooseUsSection from "../components/home/WhyChooseUsSection";
import Container from "../components/common/Container";

import Register from "./Auth/Register";
import Login from "./Auth/Login";

import {
  categories,
  featuredProducts,
  newArrivals,
  premiumBurgers,
} from "../data/homeData";

const Home = () => {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white font-poppins mt-30">

      {/* ======================================================
          01. HERO SLIDER
      ======================================================= */}

      <HeroSlider />

      {/* ======================================================
          02. FOOD CATEGORIES
      ======================================================= */}

      <CategorySlider categories={categories} />

      {/* ======================================================
          03. POPULAR FAVORITES
      ======================================================= */}

      <PopularSection />

      {/* ======================================================
          04. FEATURED / BEST SELLERS
      ======================================================= */}

      <ProductSection
        eyebrow="Handpicked For You"
        title="Featured Best Sellers"
        products={featuredProducts}
      />

      {/* ======================================================
          05. BIG PROMOTIONAL BANNER
      ======================================================= */}

      <PromotionSection />

      {/* ======================================================
          06. NEW ARRIVALS
      ======================================================= */}

      <ProductSection
        eyebrow="Fresh On The Menu"
        title="New Arrivals"
        products={newArrivals}
      />

      {/* ======================================================
          07. WHY CHOOSE US / BRAND EXPERIENCE
      ======================================================= */}

      <WhyChooseUsSection />

      {/* ======================================================
          08. PREMIUM BURGERS
      ======================================================= */}

      <ProductSection
        eyebrow="Made For Burger Lovers"
        title="Premium Burgers"
        products={premiumBurgers}
      />

      {/* ======================================================
          09. DELIVERY CTA
      ======================================================= */}

      <section className="bg-[#fffaf7] py-12 sm:py-16 lg:py-20">
        <Container>
          <div
            className="
              relative
              overflow-hidden
              rounded-[28px]
              bg-[#ed1c24]
              px-6
              py-10
              text-center
              shadow-[0_15px_40px_rgba(237,28,36,0.18)]
              sm:px-10
              sm:py-14
              lg:px-16
              lg:py-16
            "
          >

            {/* ==================================================
                DECORATIVE CIRCLES
            ================================================== */}

            <div
              className="
                pointer-events-none
                absolute
                -right-20
                -top-20
                h-48
                w-48
                rounded-full
                border-[30px]
                border-white/10
              "
            />

            <div
              className="
                pointer-events-none
                absolute
                -bottom-24
                -left-20
                h-52
                w-52
                rounded-full
                border-[35px]
                border-white/10
              "
            />

            <div
              className="
                pointer-events-none
                absolute
                left-1/2
                top-1/2
                h-72
                w-72
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-white/5
                blur-3xl
              "
            />

            {/* ==================================================
                CTA CONTENT
            ================================================== */}

            <div className="relative z-10 mx-auto max-w-3xl">

              {/* Eyebrow */}

              <span
                className="
                  inline-flex
                  rounded-full
                  bg-white/15
                  px-4
                  py-1.5
                  text-[9px]
                  font-extrabold
                  uppercase
                  tracking-[0.2em]
                  text-white
                  sm:text-[10px]
                "
              >
                Fast & Fresh Delivery
              </span>

              {/* Heading */}

              <h2
                className="
                  mt-4
                  font-poppins
                  text-3xl
                  font-black
                  leading-tight
                  tracking-tight
                  text-white
                  sm:text-4xl
                  lg:text-5xl
                "
              >
                Craving Something

                <span className="block text-[#ffd84d]">
                  Delicious?
                </span>
              </h2>

              {/* Description */}

              <p
                className="
                  mx-auto
                  mt-3
                  max-w-xl
                  text-xs
                  leading-5
                  text-white/80
                  sm:text-sm
                  sm:leading-6
                "
              >
                Order your favorite meals and enjoy
                fresh, hot food delivered straight to
                your doorstep.
              </p>

              {/* ==================================================
                  CTA BUTTONS
              ================================================== */}

              <div
                className="
                  mt-7
                  flex
                  flex-col
                  items-center
                  justify-center
                  gap-3
                  sm:flex-row
                "
              >

                {/* ORDER NOW */}

                <Link
                  to="/menu"
                  className="
                    inline-flex
                    min-w-[145px]
                    items-center
                    justify-center
                    rounded-xl
                    bg-white
                    px-6
                    py-3
                    text-xs
                    font-extrabold
                    text-[#ed1c24]
                    shadow-lg
                    transition-all
                    duration-200
                    hover:-translate-y-0.5
                    hover:shadow-xl
                    active:scale-95
                  "
                >
                  Order Now
                </Link>

                {/* CREATE ACCOUNT */}

                <button
                  type="button"
                  onClick={() => setIsRegisterOpen(true)}
                  className="
                    inline-flex
                    min-w-[145px]
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-white/40
                    bg-transparent
                    px-6
                    py-3
                    text-xs
                    font-extrabold
                    text-white
                    transition-all
                    duration-200
                    hover:bg-white/10
                    active:scale-95
                  "
                >
                  Create Account
                </button>

              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ======================================================
          10. REGISTER MODAL
      ======================================================= */}

      <Register
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />

      {/* ======================================================
          11. LOGIN MODAL
      ======================================================= */}

      <Login
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />

    </main>
  );
};

export default Home;