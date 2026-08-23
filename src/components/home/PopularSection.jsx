// src/components/home/PopularSection.jsx

import { Link } from "react-router-dom";
import { ArrowRight, Flame } from "lucide-react";

import Container from "../common/Container";
import ProductCard from "./ProductCard";

import { popularProducts } from "../../data/homeData";

const PopularSection = () => {
  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20 font-poppins">
      {/* ─────────────────────────────────────────────
          Background Decorations
      ───────────────────────────────────────────── */}
      <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-[#ed1c24]/5 blur-3xl" />

      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-orange-100/50 blur-3xl" />

      <Container>
        {/* ─────────────────────────────────────────────
            Premium Section Header
        ───────────────────────────────────────────── */}
        <div className="relative z-10 mb-9 sm:mb-11">
          <div className="flex items-end justify-between gap-6">
            {/* Left Content */}
            <div className="max-w-2xl">
              {/* Eyebrow */}
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-7 rounded-full bg-[#ed1c24]" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#ed1c24] sm:text-xs font-poppins">
                  Customer Favorites
                </span>
                <span className="h-[2px] w-7 rounded-full bg-[#ed1c24]" />
              </div>

              {/* Heading */}
              <div className="flex items-center gap-3">
                <h2 className="text-3xl font-black leading-tight tracking-tight text-[#262626] sm:text-4xl lg:text-[42px] font-poppins">
                  Popular{" "}
                  <span className="text-[#ed1c24]">
                    Favorites
                  </span>
                </h2>

            
            
              </div>

            
            </div>

            {/* ─────────────────────────────
                Desktop View All
            ───────────────────────────── */}
            <Link
              to="/menu"
              className="group hidden shrink-0 items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-[#262626] shadow-sm transition-all duration-300 hover:border-[#ed1c24] hover:bg-[#ed1c24] hover:text-white hover:shadow-lg hover:shadow-[#ed1c24]/20 sm:flex font-poppins"
            >
              View All
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

         
        </div>

        {/* ─────────────────────────────────────────────
            Products Grid
        ───────────────────────────────────────────── */}
        {popularProducts?.length > 0 ? (
          <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {popularProducts.map((product) => (
              <ProductCard
                key={product.id || product._id}
                product={product}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="relative z-10 rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-6 py-12 text-center">
            <p className="text-sm font-medium text-gray-500 font-poppins">
              No popular products available right now.
            </p>
          </div>
        )}

        {/* ─────────────────────────────────────────────
            Mobile View All
        ───────────────────────────────────────────── */}
        <div className="mt-8 flex justify-center sm:hidden">
          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 rounded-full bg-[#ed1c24] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#ed1c24]/20 transition-all duration-300 hover:bg-[#c9151c] font-poppins"
          >
            View All Menu
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default PopularSection;