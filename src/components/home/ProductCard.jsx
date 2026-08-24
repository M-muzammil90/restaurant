// src/components/home/ProductCard.jsx

import {
  ShoppingCart,
  Plus,
  Star,
  Heart,
  Eye,
  Clock,
  Flame,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const ProductCard = ({
  product,
  variant = "default",
  featured = false,
}) => {
  const [isLiked, setIsLiked] = useState(false);

  const formatPrice = (price) => {
    if (!price) return "Rs. 0";
    return `Rs. ${Number(price).toLocaleString("en-PK")}`;
  };

  const badgeStyles = {
    New: "bg-[#f2b705]",
    "Best Seller": "bg-[#ed1c24]",
    Limited: "bg-[#8f1111]",
    Popular: "bg-[#ed1c24]",
    Special: "bg-[#c99500]",
    "Chef's Choice": "bg-[#8f1111]",
  };

  const badgeClass =
    badgeStyles[product.badge] || "bg-[#ed1c24]";

  return (
    <article
      className={`
        group relative flex h-full min-w-0 flex-col overflow-hidden
        rounded-[18px]
        bg-white
        border border-gray-100
        shadow-[0_4px_18px_rgba(0,0,0,0.08)]
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-[0_10px_28px_rgba(0,0,0,0.14)]
        ${featured ? "ring-2 ring-[#f2b705]/30" : ""}
      `}
    >
      {/* =====================================================
          IMAGE AREA
      ====================================================== */}
      <div
        className="
          relative
          overflow-hidden
          bg-[#ed1c24]
          px-3
          pt-3
        "
      >
        {/* Badge */}
        <div className="absolute left-3 top-3 z-20 flex flex-col gap-1.5">
          {product.badge && (
            <span
              className={`
                inline-flex w-fit items-center gap-1
                rounded-full
                px-2.5 py-1
                text-[9px]
                font-extrabold
                uppercase
                tracking-wide
                text-white
                shadow-md
                ${badgeClass}
              `}
            >
              {product.badge === "Popular" && <Flame size={11} />}
              {product.badge}
            </span>
          )}

          {product.isNew && (
            <span
              className="
                inline-flex w-fit items-center
                rounded-full
                bg-[#f2b705]
                px-2.5 py-1
                text-[9px]
                font-extrabold
                uppercase
                tracking-wide
                text-white
                shadow-md
              "
            >
              New
            </span>
          )}
        </div>

        {/* Quick actions */}
        <div
          className="
            absolute
            right-3
            top-3
            z-20
            flex
            translate-x-1
            flex-col
            gap-2
            opacity-0
            transition-all
            duration-300
            group-hover:translate-x-0
            group-hover:opacity-100
          "
        >
          {/* Wishlist */}
          <button
            type="button"
            onClick={() => setIsLiked((prev) => !prev)}
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              bg-white
              text-gray-600
              shadow-md
              transition
              hover:scale-105
            "
            aria-label={`Add ${product.name} to wishlist`}
          >
            <Heart
              size={16}
              className={
                isLiked
                  ? "fill-[#ed1c24] text-[#ed1c24]"
                  : "text-gray-600"
              }
            />
          </button>

          {/* View */}
          <Link
            to={`/menu/${product.id}`}
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              bg-white
              text-gray-600
              shadow-md
              transition
              hover:scale-105
            "
            aria-label={`View ${product.name}`}
          >
            <Eye size={16} />
          </Link>
        </div>

        {/* Product Image */}
        <div
          className={`
            flex
            items-center
            justify-center
            ${
              variant === "featured"
                ? "h-[185px] sm:h-[220px] lg:h-[235px]"
                : "h-[155px] sm:h-[175px] lg:h-[190px]"
            }
          `}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="
              h-full
              w-full
              object-contain
              transition-transform
              duration-500
              group-hover:scale-105
            "
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        {/* Bottom curved background curve */}
        <div
          className="
            absolute
            -bottom-5
            left-1/2
            h-10
            w-[115%]
            -translate-x-1/2
            rounded-[50%]
            bg-white
          "
        />
      </div>

      {/* =====================================================
          CONTENT
      ====================================================== */}
      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-1 sm:px-4 sm:pb-4">

        {/* Name + Rating */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3
              className="
                line-clamp-1
                text-sm
                font-extrabold
                leading-5
                text-[#171717]
                transition-colors
                group-hover:text-[#ed1c24]
                sm:text-[15px]
              "
            >
              {product.name}
            </h3>

            {product.category && (
              <span
                className="
                  mt-0.5
                  block
                  text-[9px]
                  font-semibold
                  uppercase
                  tracking-[0.12em]
                  text-gray-400
                "
              >
                {product.category}
              </span>
            )}
          </div>

          {/* Rating */}
          {product.rating && (
            <div
              className="
                flex
                shrink-0
                items-center
                gap-1
                rounded-full
                bg-[#fff7df]
                px-2
                py-1
              "
            >
              <Star
                size={11}
                className="fill-[#f2b705] text-[#f2b705]"
              />

              <span className="text-[10px] font-extrabold text-[#9b7500]">
                {product.rating}
              </span>
            </div>
          )}
        </div>

        {/* Description */}
        {product.description && (
          <p
            className="
              mt-1.5
              line-clamp-2
              text-[10px]
              leading-4
              text-gray-500
              sm:text-[11px]
            "
          >
            {product.description}
          </p>
        )}

        {/* Prep Time & Calories */}
        {product.prepTime && (
          <div
            className="
              mt-2
              flex
              items-center
              gap-2.5
              text-[9px]
              font-medium
              text-gray-400
            "
          >
            <span className="flex items-center gap-1">
              <Clock size={11} />
              {product.prepTime} min
            </span>

            {product.calories && (
              <>
                <span className="text-gray-200">•</span>
                <span>{product.calories} kcal</span>
              </>
            )}
          </div>
        )}

        {/* =====================================================
            PRICE
        ====================================================== */}
        <div className="mt-3">
          <div className="flex items-center gap-2">
            <span
              className="
                text-base
                font-black
                text-[#ed1c24]
                sm:text-lg
              "
            >
              {formatPrice(product.price)}
            </span>

            {product.oldPrice && (
              <span
                className="
                  text-[10px]
                  font-medium
                  text-gray-400
                  line-through
                "
              >
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          {product.discount && (
            <span
              className="
                mt-0.5
                block
                text-[9px]
                font-bold
                text-emerald-500
              "
            >
              Save {product.discount}%
            </span>
          )}
        </div>

        {/* =====================================================
            ACTIONS
        ====================================================== */}
        <div className="mt-auto pt-3">
          <div className="flex items-center gap-2">

            {/* Quick Add Button with Link */}
            <Link
            
              to={`/menu/${product.id}`}
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-[#ed1c24]
                text-white
                shadow-md
                transition-all
                duration-200
                hover:scale-105
                hover:bg-[#c91017]
                hover:shadow-lg
                active:scale-95
              "
              aria-label={`Quick add ${product.name}`}
            >
              <Plus size={18} strokeWidth={2.7} />
            </Link>

            {/* Cart Button */}
            <button
              type="button"
              className="
                flex
                h-10
                flex-1
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-[#ed1c24]
                px-3
                text-[11px]
                font-extrabold
                uppercase
                tracking-wide
                text-white
                transition-all
                duration-200
                hover:bg-[#c91017]
                hover:shadow-lg
                active:scale-[0.98]
                sm:text-xs
              "
            >
              <ShoppingCart size={14} />
              Add to Cart
            </button>
            
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;