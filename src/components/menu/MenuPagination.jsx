// src/components/menu/MenuPagination.jsx

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import Container from "../common/Container";

const MenuPagination = ({
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  itemsPerPage = 8,
  onPageChange,
}) => {
  // If no items or only 1 page, no need to show pagination
  if (totalItems === 0 || totalPages <= 1) {
    return null;
  }

  // Calculate items range (e.g., "1-8 of 32")
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  // Generate page numbers array with dynamic ellipsis (...) logic
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
      }
    }
    return pages;
  };

  return (
    <section className="bg-[#fffaf7] pb-12 sm:pb-16 pt-4">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#f2e7e3] pt-6 sm:flex-row">
          {/* =====================================================
              LEFT: RESULTS COUNTER INFO
          ====================================================== */}
          <div className="font-poppins text-xs font-semibold text-gray-500">
            Showing <span className="font-bold text-[#171717]">{startItem}</span> to{" "}
            <span className="font-bold text-[#171717]">{endItem}</span> of{" "}
            <span className="font-bold text-[#ed1c24]">{totalItems}</span> items
          </div>

          {/* =====================================================
              RIGHT: NUMERIC PAGINATION CONTROLS
          ====================================================== */}
          <div className="flex items-center gap-1.5">
            {/* First Page Button */}
            <button
              type="button"
              onClick={() => onPageChange(1)}
              disabled={currentPage === 1}
              aria-label="First page"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#eadfda] bg-white text-gray-600 transition-all hover:border-[#ed1c24] hover:bg-[#ed1c24] hover:text-white disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronsLeft size={16} />
            </button>

            {/* Previous Page Button */}
            <button
              type="button"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#eadfda] bg-white text-gray-600 transition-all hover:border-[#ed1c24] hover:bg-[#ed1c24] hover:text-white disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>

            {/* Page Numbers */}
            <div className="flex items-center gap-1">
              {getPageNumbers().map((page, index) => {
                if (page === "...") {
                  return (
                    <span
                      key={`ellipsis-${index}`}
                      className="flex h-9 w-7 items-center justify-center font-poppins text-xs font-bold text-gray-400"
                    >
                      ...
                    </span>
                  );
                }

                const isActive = page === currentPage;

                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => onPageChange(page)}
                    className={`h-9 min-w-9 rounded-xl px-3 font-poppins text-xs font-bold transition-all ${
                      isActive
                        ? "bg-[#ed1c24] text-white shadow-md shadow-[#ed1c24]/20"
                        : "border border-[#eadfda] bg-white text-[#171717] hover:border-[#ed1c24] hover:text-[#ed1c24]"
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>

            {/* Next Page Button */}
            <button
              type="button"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#eadfda] bg-white text-gray-600 transition-all hover:border-[#ed1c24] hover:bg-[#ed1c24] hover:text-white disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>

            {/* Last Page Button */}
            <button
              type="button"
              onClick={() => onPageChange(totalPages)}
              disabled={currentPage === totalPages}
              aria-label="Last page"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#eadfda] bg-white text-gray-600 transition-all hover:border-[#ed1c24] hover:bg-[#ed1c24] hover:text-white disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronsRight size={16} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default MenuPagination;