// src/components/home/CategoryCard.jsx

import {
  Utensils,
  Pizza,
  Sandwich,
  Cake,
  Wine,
  Beef,
  Drumstick,
  Coffee,
  Flame,
  ArrowRight,
} from "lucide-react";

/* =========================================================
   FALLBACK IMAGE
========================================================= */

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=600&fit=crop&auto=format";

/* =========================================================
   CATEGORY CONFIG
========================================================= */

const CATEGORY_CONFIG = {
  Burgers: {
    icon: Beef,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=600&fit=crop&auto=format",
  },

  Pizza: {
    icon: Pizza,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop&auto=format",
  },

  Rolls: {
    icon: Sandwich,
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=600&fit=crop&auto=format",
  },

  Wings: {
    icon: Drumstick,
    image:
      "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600&h=600&fit=crop&auto=format",
  },

  Desserts: {
    icon: Cake,
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=600&fit=crop&auto=format",
  },

  Shakes: {
    icon: Coffee,
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=600&fit=crop&auto=format",
  },

  Snacks: {
    icon: Utensils,
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&h=600&fit=crop&auto=format",
  },

  Drinks: {
    icon: Wine,
    image:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&h=600&fit=crop&auto=format",
  },

  Deals: {
    icon: Flame,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=600&fit=crop&auto=format",
  },

  Kababjees: {
    icon: Beef,
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&h=600&fit=crop&auto=format",
  },

  "Fried Chicken": {
    icon: Drumstick,
    image:
      "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=600&h=600&fit=crop&auto=format",
  },

  Stripzilla: {
    icon: Sandwich,
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=600&fit=crop&auto=format",
  },
};

/* =========================================================
   CATEGORY CARD
========================================================= */

const CategoryCard = ({
  category,
  active = false,
  onClick,
}) => {
  if (!category) return null;

  const config =
    CATEGORY_CONFIG[category.name] || {
      icon: Utensils,
      image: FALLBACK_IMAGE,
    };

  const Icon = config.icon;

  const imageUrl =
    category.image ||
    config.image ||
    FALLBACK_IMAGE;

  return (
    <button
      type="button"
      onClick={() => onClick?.(category)}
      aria-label={`Select ${category.name} category`}
      aria-pressed={active}
      className="
        group
        relative
        w-[132px]
        shrink-0
        select-none
        text-left
        outline-none
        sm:w-[145px]
      "
    >
      {/* =====================================================
          MAIN CARD
      ====================================================== */}

      <div
        className={`
          relative
          overflow-hidden
          rounded-[22px]
          border
          bg-white
          px-3
          pb-3
          pt-3
          transition-all
          duration-300
          ease-out

          ${
            active
              ? `
                border-[#ed1c24]
                shadow-[0_12px_30px_rgba(237,28,36,0.16)]
              `
              : `
                border-gray-100
                shadow-[0_5px_20px_rgba(0,0,0,0.06)]
                hover:-translate-y-1
                hover:border-[#ed1c24]/20
                hover:shadow-[0_12px_28px_rgba(0,0,0,0.10)]
              `
          }
        `}
      >
        {/* =================================================
            ACTIVE TOP LINE
        ================================================= */}

        <div
          className={`
            absolute
            left-1/2
            top-0
            h-[3px]
            -translate-x-1/2
            rounded-b-full
            bg-[#ed1c24]
            transition-all
            duration-300

            ${
              active
                ? "w-12 opacity-100"
                : "w-0 opacity-0 group-hover:w-10 group-hover:opacity-100"
            }
          `}
        />

        {/* =================================================
            IMAGE
        ================================================= */}

        <div className="relative flex justify-center">
          {/* Soft background circle */}

          <div
            className={`
              absolute
              inset-1
              rounded-full
              transition-all
              duration-300

              ${
                active
                  ? "bg-[#fff1f1] scale-105"
                  : "bg-[#fafafa] group-hover:bg-[#fff5f5]"
              }
            `}
          />

          {/* Image */}

          <div
            className={`
              relative
              z-10
              h-[82px]
              w-[82px]
              overflow-hidden
              rounded-full
              border-[3px]
              bg-white
              transition-all
              duration-500

              sm:h-[92px]
              sm:w-[92px]

              ${
                active
                  ? `
                    border-[#ed1c24]
                    shadow-[0_6px_18px_rgba(237,28,36,0.20)]
                  `
                  : `
                    border-white
                    shadow-[0_5px_15px_rgba(0,0,0,0.10)]
                    group-hover:scale-105
                    group-hover:border-[#fff1f1]
                  `
              }
            `}
          >
            <img
              src={imageUrl}
              alt={category.name}
              loading="lazy"
              decoding="async"
              className="
                h-full
                w-full
                object-cover
                transition-transform
                duration-500
                ease-out
                group-hover:scale-110
              "
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
            />
          </div>

          {/* =================================================
              ICON
          ================================================= */}

          <div
            className={`
              absolute
              bottom-0
              right-3
              z-20
              flex
              h-7
              w-7
              items-center
              justify-center
              rounded-full
              border-2
              border-white
              shadow-md
              transition-all
              duration-300

              ${
                active
                  ? "bg-[#ed1c24] text-white"
                  : `
                    bg-white
                    text-gray-500
                    group-hover:bg-[#ed1c24]
                    group-hover:text-white
                  `
              }
            `}
          >
            <Icon
              size={13}
              strokeWidth={2.5}
            />
          </div>
        </div>

        {/* =================================================
            CATEGORY NAME
        ================================================= */}

        <div className="mt-3 text-center">
          <h3
            className={`
              truncate
              font-poppins
              text-[12px]
              font-extrabold
              leading-4
              tracking-tight
              transition-colors
              duration-200

              ${
                active
                  ? "text-[#ed1c24]"
                  : "text-[#252525] group-hover:text-[#ed1c24]"
              }
            `}
          >
            {category.name}
          </h3>

          {/* Product count */}

          {category.count !== undefined &&
            category.count !== null && (
              <p
                className={`
                  mt-0.5
                  font-poppins
                  text-[9px]
                  font-semibold
                  transition-colors

                  ${
                    active
                      ? "text-[#ed1c24]/60"
                      : "text-gray-400"
                  }
                `}
              >
                {category.count} items
              </p>
            )}
        </div>

        {/* =================================================
            ACTIVE CHECK / ARROW
        ================================================= */}

        <div
          className={`
            absolute
            bottom-3
            right-3
            flex
            h-5
            w-5
            items-center
            justify-center
            rounded-full
            bg-[#ed1c24]
            text-white
            transition-all
            duration-300

            ${
              active
                ? "translate-x-0 opacity-100"
                : "translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
            }
          `}
        >
          <ArrowRight
            size={10}
            strokeWidth={3}
          />
        </div>
      </div>
    </button>
  );
};

export default CategoryCard;