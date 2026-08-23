import { useState } from "react";
import {
  SlidersHorizontal,
  ChevronDown,
  ArrowUpDown,
} from "lucide-react";

import Container from "../common/Container";

const MenuToolbar = ({
  activeCategory = "All",
  totalItems = 48,
  onSortChange,
  onFilterClick,
}) => {
  const [sort, setSort] = useState("popular");

  const handleSortChange = (e) => {
    const value = e.target.value;

    setSort(value);

    if (onSortChange) {
      onSortChange(value);
    }
  };

  return (
    <section className="bg-[#fffaf7] py-5 sm:py-6">
      <Container>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          {/* =================================================
              LEFT SIDE
          ================================================== */}

          <div>
            <div className="flex items-center gap-2">

              <h3 className="text-base font-bold text-[#222] sm:text-lg">
                {activeCategory === "All"
                  ? "All Menu Items"
                  : activeCategory}
              </h3>

              <span className="rounded-full bg-[#ed1c24]/10 px-2.5 py-1 text-[10px] font-bold text-[#ed1c24]">
                {totalItems}
              </span>

            </div>

            <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
              Showing delicious options for you
            </p>
          </div>


          {/* =================================================
              RIGHT SIDE
          ================================================== */}

          <div className="flex w-full items-center gap-2 sm:w-auto">

            {/* Filter Button */}
            <button
              type="button"
              onClick={onFilterClick}
              className="
                flex
                h-11
                flex-1
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-gray-200
                bg-white
                px-4
                text-xs
                font-semibold
                text-[#333]
                shadow-sm
                transition-all
                duration-300
                hover:border-[#ed1c24]/30
                hover:text-[#ed1c24]
                active:scale-[0.98]
                sm:flex-none
              "
            >
              <SlidersHorizontal size={16} />

              <span>
                Filters
              </span>
            </button>


            {/* Sort */}
            <div className="relative flex-1 sm:flex-none">

              <div className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-gray-400">
                <ArrowUpDown size={14} />
              </div>

              <select
                value={sort}
                onChange={handleSortChange}
                aria-label="Sort menu items"
                className="
                  h-11
                  w-full
                  appearance-none
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  pl-9
                  pr-9
                  text-xs
                  font-semibold
                  text-[#333]
                  outline-none
                  shadow-sm
                  transition-all
                  duration-300
                  focus:border-[#ed1c24]/40
                  focus:ring-4
                  focus:ring-[#ed1c24]/5
                  sm:w-[180px]
                "
              >
                <option value="popular">
                  Most Popular
                </option>

                <option value="newest">
                  Newest
                </option>

                <option value="price-low">
                  Price: Low to High
                </option>

                <option value="price-high">
                  Price: High to Low
                </option>

                <option value="rating">
                  Highest Rated
                </option>
              </select>

              <ChevronDown
                size={15}
                className="
                  pointer-events-none
                  absolute
                  right-3
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                "
              />

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
};

export default MenuToolbar;