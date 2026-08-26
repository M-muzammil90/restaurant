import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../common/Container";
import ProductCard from "./ProductCard";

import { popularProducts } from "../../data/homeData";

const PopularSection = () => {
  return (
    <section className="bg-white py-8 font-poppins sm:py-10 lg:py-12">
      <Container>
        {/* =====================================================
            SECTION HEADER
        ===================================================== */}

        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-7">
          {/* LEFT */}

          <div>
            {/* Eyebrow */}

            <div className="mb-1.5 flex items-center gap-2">
              <span className="h-[2px] w-5 rounded-full bg-[#ed1c24]" />

              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#ed1c24] sm:text-[10px]">
                Customer Favorites
              </span>
            </div>

            {/* Heading */}

            <h2 className="text-xl font-black leading-tight tracking-tight text-[#171717] sm:text-2xl lg:text-[28px]">
              Popular{" "}
              <span className="text-[#ed1c24]">
                Favorites
              </span>
            </h2>

            {/* Small underline */}

            <div className="mt-2 h-[3px] w-8 rounded-full bg-[#ed1c24]" />
          </div>

          {/* =================================================
              DESKTOP VIEW ALL
          ================================================= */}

          <Link
            to="/menu"
            className="
              group
              hidden
              items-center
              gap-1.5
              rounded-full
              border
              border-gray-200
              bg-white
              px-4
              py-2
              text-[10px]
              font-bold
              text-[#262626]
              transition-all
              duration-200
              hover:border-[#ed1c24]
              hover:bg-[#ed1c24]
              hover:text-white
              sm:inline-flex
              sm:px-4
              sm:py-2.5
              sm:text-xs
            "
          >
            View All

            <ArrowRight
              size={14}
              className="
                transition-transform
                duration-200
                group-hover:translate-x-1
              "
            />
          </Link>
        </div>

        {/* =====================================================
            PRODUCTS
        ===================================================== */}

        {popularProducts?.length > 0 ? (
          <div
            className="
              grid
              grid-cols-2
              gap-3
              sm:grid-cols-2
              sm:gap-4
              lg:grid-cols-3
              lg:gap-5
              xl:grid-cols-4
            "
          >
            {popularProducts.map((product) => (
              <ProductCard
                key={product.id || product._id}
                product={product}
              />
            ))}
          </div>
        ) : (
          /* ===================================================
             EMPTY STATE
          =================================================== */

          <div
            className="
              rounded-2xl
              border
              border-dashed
              border-gray-200
              bg-gray-50
              px-5
              py-10
              text-center
            "
          >
            <p className="text-xs font-medium text-gray-500">
              No popular products available right now.
            </p>
          </div>
        )}

        {/* =====================================================
            MOBILE VIEW ALL
        ===================================================== */}

        {popularProducts?.length > 0 && (
          <div className="mt-6 flex justify-center sm:hidden">
            <Link
              to="/menu"
              className="
                group
                inline-flex
                items-center
                gap-1.5
                rounded-full
                bg-[#ed1c24]
                px-5
                py-2.5
                text-[11px]
                font-extrabold
                text-white
                shadow-sm
                transition-all
                duration-200
                hover:bg-[#c91017]
                active:scale-95
              "
            >
              View All Menu

              <ArrowRight
                size={14}
                className="
                  transition-transform
                  duration-200
                  group-hover:translate-x-1
                "
              />
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
};

export default PopularSection;