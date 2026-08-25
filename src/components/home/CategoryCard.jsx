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
} from "lucide-react";

/* =========================================================
   FALLBACK & CATEGORY CONFIG
========================================================= */

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=600&fit=crop&auto=format";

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
   CATEGORY CARD COMPONENT
========================================================= */

const CategoryCard = ({ category, active = false, onClick }) => {
  if (!category) return null;

  const config = CATEGORY_CONFIG[category.name] || {
    icon: Utensils,
    image: FALLBACK_IMAGE,
  };

  const Icon = config.icon;
  const imageUrl = category.image || config.image || FALLBACK_IMAGE;

  return (
    <button
      type="button"
      onClick={() => onClick?.(category)}
      aria-label={`Select ${category.name} category`}
      aria-pressed={active}
      className="group relative flex w-[110px] shrink-0 select-none flex-col items-center outline-none sm:w-[125px]"
    >
      <div
        className={`relative flex w-full flex-col items-center rounded-2xl border p-3 transition-all duration-300 ${
          active
            ? "border-[#ed1c24] bg-white shadow-[0_10px_25px_-5px_rgba(237,28,36,0.2)]"
            : "border-gray-100 bg-white/90 shadow-sm hover:-translate-y-1 hover:border-gray-200 hover:shadow-md"
        }`}
      >
        {/* ACTIVE TOP INDICATOR BADGE */}
        {active && (
          <span className="absolute -top-[1.5px] left-1/2 h-[3px] w-8 -translate-x-1/2 rounded-b-full bg-[#ed1c24]" />
        )}

        {/* ITEM COUNT BADGE */}
        {category.count !== undefined && category.count !== null && (
          <span className="absolute right-2 top-2 z-10 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#ed1c24] px-1 font-poppins text-[9px] font-bold text-white shadow-sm">
            {category.count}
          </span>
        )}

        {/* IMAGE & FLOATING ICON CONTAINER */}
        <div className="relative mt-1">
          <div
            className={`relative h-16 w-16 overflow-hidden rounded-full border-2 transition-transform duration-300 ease-out sm:h-20 sm:w-20 ${
              active
                ? "border-[#ed1c24] ring-4 ring-[#ed1c24]/10"
                : "border-white shadow-sm ring-1 ring-gray-100 group-hover:scale-105"
            }`}
          >
            <img
              src={imageUrl}
              alt={category.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
            />
          </div>

          {/* FLOATING ICON BADGE */}
          <div
            className={`absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border shadow-sm transition-all duration-300 ${
              active
                ? "border-[#ed1c24] bg-[#ed1c24] text-white"
                : "border-gray-100 bg-white text-gray-500 group-hover:border-[#fff1f1] group-hover:bg-[#fff1f1] group-hover:text-[#ed1c24]"
            }`}
          >
            <Icon size={12} strokeWidth={2.5} />
          </div>
        </div>

        {/* TITLE */}
        <div className="mt-3 w-full text-center">
          <h3
            className={`truncate font-poppins text-xs font-bold tracking-tight transition-colors ${
              active ? "text-[#ed1c24]" : "text-gray-800 group-hover:text-[#ed1c24]"
            }`}
          >
            {category.name}
          </h3>
        </div>
      </div>
    </button>
  );
};

export default CategoryCard;