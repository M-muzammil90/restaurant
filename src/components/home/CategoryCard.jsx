// src/components/home/CategoryCard.jsx

import {
  Utensils,
  Coffee,
  Pizza,
  Sandwich,
  Cake,
  Wine,
  Beef,
  Drumstick,
  Salad,
} from "lucide-react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop&auto=format";

const CATEGORY_CONFIG = {
  Burgers: {
    icon: Beef,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=500&fit=crop&auto=format",
  },

  Pizza: {
    icon: Pizza,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=500&fit=crop&auto=format",
  },

  Rolls: {
    icon: Sandwich,
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&h=500&fit=crop&auto=format",
  },

  Wings: {
    icon: Drumstick,
    image:
      "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500&h=500&fit=crop&auto=format",
  },

  Desserts: {
    icon: Cake,
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&h=500&fit=crop&auto=format",
  },

  Shakes: {
    icon: Coffee,
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&h=500&fit=crop&auto=format",
  },

  Snacks: {
    icon: Utensils,
    image:
      "https://images.unsplash.com/photo-1625938144747-35ae1bf3c9cc?w=500&h=500&fit=crop&auto=format",
  },

  Drinks: {
    icon: Wine,
    image:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&h=500&fit=crop&auto=format",
  },

  Deals: {
    icon: Salad,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=500&h=500&fit=crop&auto=format",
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

const VARIANTS = {
  default: {
    card: `
      bg-white
      border border-gray-100
      shadow-sm
      hover:shadow-xl
      hover:-translate-y-1
    `,
    image:
      "border border-gray-100 group-hover:border-[#ed1c24]/30",
    title:
      "text-gray-800 group-hover:text-[#ed1c24]",
  },

  minimal: {
    card: `
      bg-white
      border border-gray-100
      shadow-sm
      hover:shadow-xl
      hover:-translate-y-1
    `,
    image:
      "border-2 border-gray-100 group-hover:border-[#ed1c24]",
    title:
      "text-gray-800 group-hover:text-[#ed1c24]",
  },

  glass: {
    card: `
      bg-white/10
      backdrop-blur-xl
      border border-white/20
      shadow-lg
      hover:bg-white/15
      hover:border-[#ed1c24]/50
      hover:shadow-[0_15px_40px_rgba(237,28,36,0.18)]
      dark:bg-white/5
    `,
    image:
      "border border-white/20 group-hover:border-[#ed1c24]",
    title:
      "text-white group-hover:text-[#ff4b52]",
  },

  neon: {
    card: `
      bg-[#170808]
      border border-[#ed1c24]/20
      shadow-lg
      hover:border-[#ed1c24]
      hover:shadow-[0_0_30px_rgba(237,28,36,0.25)]
    `,
    image:
      "border-2 border-[#ed1c24]/20 group-hover:border-[#ed1c24]",
    title:
      "text-white group-hover:text-[#ed1c24]",
  },

  classic: {
    card: `
      bg-gradient-to-br from-[#8b1a1a] to-[#a52a2a]
      shadow-lg
      hover:shadow-2xl
      hover:-translate-y-1
    `,
    image:
      "border-4 border-yellow-400/30 group-hover:border-yellow-400",
    title:
      "text-yellow-400 group-hover:text-yellow-300",
  },

  colorful: {
    card: `
      bg-gradient-to-br from-[#ed1c24] to-[#9b1118]
      shadow-lg
      hover:shadow-2xl
      hover:-translate-y-1
    `,
    image:
      "border-2 border-white/30 group-hover:border-white",
    title:
      "text-white group-hover:text-yellow-300",
  },
};

const CategoryCard = ({
  category,
  variant = "default",
  active = false,
  onClick,
}) => {
  if (!category) return null;

  const config = CATEGORY_CONFIG[category.name] || {
    icon: Utensils,
    image: FALLBACK_IMAGE,
  };

  const Icon = config.icon;

  const styles = VARIANTS[variant] || VARIANTS.default;

  const imageUrl = category.image || config.image || FALLBACK_IMAGE;

  return (
    <button
      type="button"
      onClick={() => onClick?.(category)}
      aria-label={`View ${category.name} category`}
      aria-pressed={active}
      className="
        group
        relative
        flex
        min-w-[108px]
        snap-start
        flex-col
        items-center
        rounded-2xl
        outline-none
        transition-all
        duration-300
        focus-visible:ring-2
        focus-visible:ring-[#ed1c24]
        focus-visible:ring-offset-2
        sm:min-w-[125px]
        md:min-w-[135px]
      "
    >
      {/* Card */}
      <div
        className={`
          relative
          w-full
          overflow-hidden
          rounded-2xl
          p-4
          transition-all
          duration-300
          ${styles.card}
          ${
            active
              ? "ring-2 ring-[#ed1c24] shadow-[0_10px_30px_rgba(237,28,36,0.20)]"
              : ""
          }
        `}
      >
        {/* Active Indicator */}
        {active && (
          <span
            className="
              absolute
              left-1/2
              top-0
              h-1
              w-10
              -translate-x-1/2
              rounded-b-full
              bg-[#ed1c24]
            "
          />
        )}

        {/* Hover Glow */}
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            rounded-2xl
            bg-gradient-to-br
            from-[#ed1c24]/10
            via-transparent
            to-transparent
            opacity-0
            transition-opacity
            duration-500
            group-hover:opacity-100
          "
        />

        {/* Image */}
        <div
          className={`
            relative
            mx-auto
            h-20
            w-20
            overflow-hidden
            rounded-full
            shadow-md
            transition-all
            duration-500
            group-hover:scale-105
            group-hover:shadow-xl
            sm:h-24
            sm:w-24
            ${styles.image}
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
              duration-700
              ease-out
              group-hover:scale-110
            "
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = FALLBACK_IMAGE;
            }}
          />

          {/* Image Overlay */}
          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black/40
              via-transparent
              to-transparent
              opacity-0
              transition-opacity
              duration-300
              group-hover:opacity-100
            "
          />

          {/* Hover Icon */}
          <div
            className="
              absolute
              inset-0
              flex
              items-center
              justify-center
              opacity-0
              transition-all
              duration-300
              group-hover:opacity-100
            "
          >
            <span
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                bg-white/95
                text-[#ed1c24]
                shadow-lg
                transition-transform
                duration-300
                group-hover:scale-100
              "
            >
              <Icon size={18} strokeWidth={2.5} />
            </span>
          </div>
        </div>

        {/* Category Name */}
        <h3
          className={`
            relative
            z-10
            mt-3
            truncate
            text-center
            text-xs
            font-bold
            transition-colors
            duration-300
            sm:text-sm
            ${styles.title}
          `}
        >
          {category.name}
        </h3>

        {/* Count */}
        {category.count !== undefined && category.count !== null && (
          <span
            className="
              absolute
              right-2
              top-2
              rounded-full
              bg-[#ed1c24]
              px-2
              py-0.5
              text-[9px]
              font-bold
              text-white
              shadow-md
              sm:text-[10px]
            "
          >
            {category.count}
          </span>
        )}
      </div>

      {/* Bottom Active Line */}
      <span
        className={`
          mt-2
          h-0.5
          rounded-full
          bg-[#ed1c24]
          transition-all
          duration-300
          ${
            active
              ? "w-10 opacity-100"
              : "w-0 opacity-0 group-hover:w-8 group-hover:opacity-100"
          }
        `}
      />
    </button>
  );
};

export default CategoryCard;