import {
  Utensils,
  Beef,
  Pizza,
  Drumstick,
  Sandwich,
  Cake,
  Coffee,
  Wine,
  Salad,
  Sparkles,
} from "lucide-react";

import Container from "../common/Container";

const MenuCategories = ({
  categories = [],
  activeCategory = "All",
  onCategoryChange,
}) => {
  // ---------------------------------------------------------
  // Icon Mapping
  // ---------------------------------------------------------
  const iconMap = {
    All: Utensils,
    Burgers: Beef,
    Pizza: Pizza,
    Chicken: Drumstick,
    Rolls: Sandwich,
    Wings: Drumstick,
    Desserts: Cake,
    Shakes: Coffee,
    Drinks: Wine,
    Snacks: Salad,
    Deals: Sparkles,
  };

  // ---------------------------------------------------------
  // Default Categories
  // ---------------------------------------------------------
  const defaultCategories = [
    {
      id: "all",
      name: "All",
      count: 48,
    },
    {
      id: "burgers",
      name: "Burgers",
      count: 12,
    },
    {
      id: "pizza",
      name: "Pizza",
      count: 8,
    },
    {
      id: "chicken",
      name: "Chicken",
      count: 7,
    },
    {
      id: "rolls",
      name: "Rolls",
      count: 6,
    },
    {
      id: "wings",
      name: "Wings",
      count: 5,
    },
    {
      id: "desserts",
      name: "Desserts",
      count: 4,
    },
    {
      id: "shakes",
      name: "Shakes",
      count: 3,
    },
    {
      id: "drinks",
      name: "Drinks",
      count: 3,
    },
  ];

  const categoryList =
    categories.length > 0 ? categories : defaultCategories;

  return (
    <section className="border-b border-gray-100 bg-white py-8 sm:py-10">
      <Container>

        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#ed1c24] sm:text-xs">
              Browse Categories
            </p>

            <h2 className="mt-1.5 text-xl font-bold tracking-tight text-[#222] sm:text-2xl">
              What are you craving?
            </h2>
          </div>

          <p className="hidden text-xs text-gray-400 sm:block">
            Choose a category to explore
          </p>

        </div>


        {/* =====================================================
            CATEGORY LIST
        ====================================================== */}

        <div
          className="
            -mx-4
            overflow-x-auto
            px-4
            pb-2
            scrollbar-none
            sm:-mx-0
            sm:px-0
          "
        >

          <div className="flex min-w-max gap-3">

            {categoryList.map((category) => {
              const Icon =
                iconMap[category.name] || Utensils;

              const isActive =
                activeCategory?.toLowerCase() ===
                category.name.toLowerCase();

              return (
                <button
                  key={category.id || category.name}
                  type="button"
                  onClick={() =>
                    onCategoryChange?.(category.name)
                  }
                  aria-pressed={isActive}
                  className={`
                    group
                    flex
                    min-w-[105px]
                    items-center
                    gap-2.5
                    rounded-2xl
                    border
                    px-3.5
                    py-3
                    text-left
                    transition-all
                    duration-300
                    active:scale-[0.97]

                    ${
                      isActive
                        ? `
                          border-[#ed1c24]
                          bg-[#ed1c24]
                          text-white
                          shadow-lg
                          shadow-[#ed1c24]/20
                        `
                        : `
                          border-gray-100
                          bg-[#fffaf7]
                          text-[#222]
                          hover:border-[#ed1c24]/30
                          hover:bg-[#ed1c24]/5
                        `
                    }
                  `}
                >

                  {/* Icon */}
                  <span
                    className={`
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      transition-colors
                      duration-300

                      ${
                        isActive
                          ? "bg-white/15 text-white"
                          : "bg-white text-[#ed1c24] shadow-sm group-hover:bg-[#ed1c24]/10"
                      }
                    `}
                  >
                    <Icon size={17} />
                  </span>


                  {/* Name + Count */}
                  <span className="min-w-0">

                    <span
                      className={`
                        block
                        whitespace-nowrap
                        text-xs
                        font-bold
                        ${
                          isActive
                            ? "text-white"
                            : "text-[#222]"
                        }
                      `}
                    >
                      {category.name}
                    </span>

                    {category.count !== undefined && (
                      <span
                        className={`
                          mt-0.5
                          block
                          text-[9px]
                          font-medium

                          ${
                            isActive
                              ? "text-white/60"
                              : "text-gray-400"
                          }
                        `}
                      >
                        {category.count} items
                      </span>
                    )}

                  </span>

                </button>
              );
            })}

          </div>

        </div>


        {/* =====================================================
            MOBILE SCROLL HINT
        ====================================================== */}

        <div className="mt-3 flex items-center justify-center gap-2 sm:hidden">
          <span className="h-px w-6 bg-gray-200" />

          <span className="text-[9px] font-medium uppercase tracking-wider text-gray-300">
            Swipe to explore
          </span>

          <span className="h-px w-6 bg-gray-200" />
        </div>

      </Container>
    </section>
  );
};

export default MenuCategories;