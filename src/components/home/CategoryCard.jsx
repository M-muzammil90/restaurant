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
} from "lucide-react";

/* =========================================================
   FALLBACK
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
      "https://images.unsplash.com/photo-1625938144747-35ae1bf3c9cc?w=600&h=600&fit=crop&auto=format",
  },

  Drinks: {
    icon: Wine,
    image:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&h=600&fit=crop&auto=format",
  },

  Deals: {
    icon: Utensils,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&h=600&fit=crop&auto=format",
  },

  Kababjees: {
    icon: Beef,
    image: FALLBACK_IMAGE,
  },

  "Fried Chicken": {
    icon: Drumstick,
    image: FALLBACK_IMAGE,
  },

  Stripzilla: {
    icon: Sandwich,
    image: FALLBACK_IMAGE,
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
    category.image || config.image || FALLBACK_IMAGE;

  return (
    <button
      type="button"
      onClick={() => onClick?.(category)}
      aria-label={`View ${category.name} category`}
      aria-pressed={active}
      className="
        group
        relative
        w-[118px]
        shrink-0
        snap-start
        text-left
        outline-none
        sm:w-[132px]
        md:w-[145px]
      "
    >
      {/* =====================================================
          CARD
      ====================================================== */}

      <div
        className={`
          relative
          overflow-hidden
          rounded-[20px]
          border
          bg-white
          p-3.5
          transition-all
          duration-300
          sm:p-4

          ${
            active
              ? `
                border-[#ed1c24]
                shadow-[0_12px_35px_rgba(237,28,36,0.16)]
              `
              : `
                border-gray-100
                shadow-[0_6px_22px_rgba(0,0,0,0.05)]
                hover:-translate-y-1
                hover:border-[#ed1c24]/25
                hover:shadow-[0_14px_35px_rgba(0,0,0,0.09)]
              `
          }

          focus-visible:ring-2
          focus-visible:ring-[#ed1c24]
          focus-visible:ring-offset-2
        `}
      >
        {/* =================================================
            ACTIVE TOP BAR
        ================================================== */}

        <span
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
                ? "w-10 opacity-100"
                : "w-0 opacity-0"
            }
          `}
        />

        {/* =================================================
            COUNT
        ================================================== */}

        {category.count !== undefined &&
          category.count !== null && (
            <span
              className="
                absolute
                right-2.5
                top-2.5
                z-20
                min-w-[24px]
                rounded-full
                bg-[#ed1c24]
                px-1.5
                py-1
                text-center
                text-[9px]
                font-bold
                leading-none
                text-white
                shadow-sm
              "
            >
              {category.count}
            </span>
          )}

        {/* =================================================
            IMAGE
        ================================================== */}

        <div
          className={`
            relative
            mx-auto
            h-[76px]
            w-[76px]
            overflow-hidden
            rounded-full
            border-[3px]
            bg-gray-50
            transition-all
            duration-500

            sm:h-[88px]
            sm:w-[88px]

            ${
              active
                ? "border-[#ed1c24]/20 shadow-[0_8px_22px_rgba(237,28,36,0.18)]"
                : "border-white shadow-[0_6px_18px_rgba(0,0,0,0.10)] group-hover:border-[#ed1c24]/15 group-hover:shadow-[0_8px_22px_rgba(0,0,0,0.14)]"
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
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = FALLBACK_IMAGE;
            }}
          />

          {/* Subtle Image Overlay */}
          <div
            className="
              pointer-events-none
              absolute
              inset-0
              rounded-full
              bg-gradient-to-t
              from-black/20
              via-transparent
              to-transparent
              opacity-0
              transition-opacity
              duration-300
              group-hover:opacity-100
            "
          />
        </div>

        {/* =================================================
            CATEGORY INFO
        ================================================== */}

        <div className="mt-3 text-center">
          <h3
            className={`
              truncate
              text-[12px]
              font-extrabold
              tracking-tight
              transition-colors
              duration-200
              sm:text-[13px]

              ${
                active
                  ? "text-[#ed1c24]"
                  : "text-[#171717] group-hover:text-[#ed1c24]"
              }
            `}
          >
            {category.name}
          </h3>

          {/* Small category icon */}
          <div
            className={`
              mx-auto
              mt-1.5
              flex
              h-5
              w-5
              items-center
              justify-center
              rounded-full
              transition-all
              duration-300

              ${
                active
                  ? "bg-[#ed1c24] text-white"
                  : "bg-gray-50 text-gray-400 group-hover:bg-[#fff1f1] group-hover:text-[#ed1c24]"
              }
            `}
          >
            <Icon size={11} strokeWidth={2.5} />
          </div>
        </div>
      </div>

      {/* =====================================================
          BOTTOM ACTIVE INDICATOR
      ====================================================== */}

      <div className="flex justify-center">
        <span
          className={`
            mt-2
            h-[3px]
            rounded-full
            bg-[#ed1c24]
            transition-all
            duration-300

            ${
              active
                ? "w-8 opacity-100"
                : "w-0 opacity-0 group-hover:w-6 group-hover:opacity-70"
            }
          `}
        />
      </div>
    </button>
  );
};

export default CategoryCard;