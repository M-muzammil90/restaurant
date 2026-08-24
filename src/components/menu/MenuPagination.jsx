// src/components/menu/MenuPagination.jsx

import { ChevronDown, Loader2 } from "lucide-react";
import Container from "../common/Container";

const MenuPagination = ({
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  itemsPerPage = 8,
  loading = false,
  onLoadMore,
}) => {
  const hasMore = currentPage < totalPages;

  // Calculate visible items
  const visibleItems = Math.min(
    currentPage * itemsPerPage,
    totalItems
  );

  // Nothing to show
  if (totalItems === 0) {
    return null;
  }

  return (
    <section className="bg-[#fffaf7] pb-12 sm:pb-16">
      <Container>

        {/* =====================================================
            TOP LINE
        ====================================================== */}

        <div className="mx-auto max-w-md">

          <div className="mb-3 flex items-center justify-between text-[10px] font-medium text-gray-400 sm:text-xs">
            <span>
              Showing{" "}
              <strong className="font-bold text-[#222]">
                {visibleItems}
              </strong>{" "}
              of{" "}
              <strong className="font-bold text-[#222]">
                {totalItems}
              </strong>{" "}
              items
            </span>

            <span>
              Page {currentPage} of {totalPages}
            </span>
          </div>


          {/* ===================================================
              PROGRESS BAR
          ==================================================== */}

          <div className="h-1.5 overflow-hidden rounded-full bg-gray-200">

            <div
              className="
                h-full
                rounded-full
                bg-[#ed1c24]
                transition-all
                duration-500
              "
              style={{
                width: `${
                  totalItems
                    ? Math.min(
                        (visibleItems / totalItems) * 100,
                        100
                      )
                    : 0
                }%`,
              }}
            />

          </div>


          {/* ===================================================
              LOAD MORE
          ==================================================== */}

          {hasMore && (
            <button
              type="button"
              onClick={onLoadMore}
              disabled={loading}
              className="
                group
                mx-auto
                mt-6
                flex
                min-h-11
                items-center
                justify-center
                gap-2
                rounded-full
                border
                border-gray-200
                bg-white
                px-6
                text-xs
                font-extrabold
                text-[#222]
                shadow-sm
                transition-all
                duration-300
                hover:border-[#ed1c24]
                hover:bg-[#ed1c24]
                hover:text-white
                hover:shadow-lg
                hover:shadow-[#ed1c24]/15
                active:scale-95
                disabled:cursor-not-allowed
                disabled:opacity-60
                sm:px-8
                sm:text-sm
              "
            >
              {loading ? (
                <>
                  <Loader2
                    size={16}
                    className="animate-spin"
                  />

                  Loading...
                </>
              ) : (
                <>
                  Load More

                  <ChevronDown
                    size={16}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-y-0.5
                    "
                  />
                </>
              )}
            </button>
          )}

          {/* ===================================================
              ALL ITEMS LOADED
          ==================================================== */}

          {!hasMore && (
            <div className="mt-6 flex items-center justify-center gap-3">

              <span className="h-px w-10 bg-gray-200" />

              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
                You've seen it all
              </span>

              <span className="h-px w-10 bg-gray-200" />

            </div>
          )}

        </div>

      </Container>
    </section>
  );
};

export default MenuPagination;