import { useState } from "react";

import HeroSlider from "../components/home/HeroSlider";
import CategorySlider from "../components/home/CategorySlider";
import ProductSection from "../components/home/ProductSection";
import PopularSection from "../components/home/PopularSection";
import PromotionSection from "../components/home/PromotionSection";
import WhyChooseUsSection from "../components/home/WhyChooseUsSection";
import Container from "../components/common/Container";

import Register from "./Auth/Register";
import Login from "./Auth/Login";

import {
  categories,
  featuredProducts,
  sandoProducts,
  exclusiveDeals,
  summerDeals,
  newArrivals,
  newDeals,
  premiumBurgers,
  parathaBurgers,
} from "../data/homeData";

const Home = () => {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white">
      {/* ======================================================
          HERO + HOME CONTENT
      ======================================================= */}
      <div className="mt-30">
        <HeroSlider />

        <CategorySlider categories={categories} />

        <PopularSection />
      </div>

      <ProductSection
        eyebrow="Fresh & Delicious"
        title="Featured Products"
        products={featuredProducts}
      />

      <ProductSection
        title="Sando"
        products={sandoProducts}
      />

      <ProductSection
        title="Exclusive Deals"
        products={exclusiveDeals}
      />

      <PromotionSection />

      <ProductSection
        title="Summer Deals"
        products={summerDeals}
      />

      <ProductSection
        title="New Arrival"
        products={newArrivals}
      />

      <ProductSection
        title="New Deals"
        products={newDeals}
      />

      <ProductSection
        title="Premium Burgers"
        products={premiumBurgers}
      />

      <WhyChooseUsSection />

      <ProductSection
        title="Lacha Paratha Burger"
        products={parathaBurgers}
      />

      {/* ======================================================
          REGISTER CTA
      ======================================================= */}
      <div className="bg-[#fffaf7]">
        <section className="relative overflow-hidden py-12 lg:py-20">
          <Container>
            <div className="flex flex-col items-center text-center">
              <span
                className="
                  inline-block
                  rounded-full
                  bg-[#fff1f1]
                  px-4
                  py-1.5
                  font-poppins
                  text-xs
                  font-extrabold
                  uppercase
                  tracking-wider
                  text-[#ed1c24]
                "
              >
                Fastest Food Delivery
              </span>

              <h2
                className="
                  mt-4
                  max-w-5xl
                  font-poppins
                  text-4xl
                  font-black
                  text-[#171717]
                  sm:text-5xl
                  lg:text-6xl
                "
              >
                Craving Delicious Food Delivered To{" "}
                <span className="text-[#ed1c24]">
                  Your Door?
                </span>
              </h2>

              <p
                className="
                  mt-4
                  max-w-xl
                  font-poppins
                  text-sm
                  text-gray-500
                  sm:text-base
                "
              >
                Join thousands of food lovers today.
                Register now and get exclusive discount
                vouchers on your first 3 orders.
              </p>

              <button
                type="button"
                onClick={() => setIsRegisterOpen(true)}
                className="
                  mt-8
                  rounded-2xl
                  bg-[#ed1c24]
                  px-8
                  py-4
                  font-poppins
                  text-sm
                  font-extrabold
                  text-white
                  shadow-xl
                  transition-all
                  duration-300
                  hover:bg-[#c91017]
                  hover:shadow-2xl
                  active:scale-95
                "
              >
                Register Now
              </button>
            </div>
          </Container>
        </section>
      </div>

      {/* ======================================================
          REGISTER POPUP
      ======================================================= */}
      <Register
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />

      {/* ======================================================
          LOGIN POPUP
      ======================================================= */}
      <Login
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />
    </main>
  );
};

export default Home;