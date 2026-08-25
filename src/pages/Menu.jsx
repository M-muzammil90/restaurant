import { useMemo, useState } from "react";

// ─────────────────────────────────────────────────────────────
// Existing Components
// ─────────────────────────────────────────────────────────────
import MenuHero from "../components/menu/MenuHero";
import MenuCategories from "../components/menu/MenuCategories";
import MenuToolbar from "../components/menu/MenuToolbar";
import MenuProductGrid from "../components/menu/MenuProductGrid";
import MenuPagination from "../components/menu/MenuPagination";
import MenuCTA from "../components/menu/MenuCTA";

// ─────────────────────────────────────────────────────────────
// Additional Sections
// ─────────────────────────────────────────────────────────────
import MenuDealsBanner from "../components/menu/MenuDealsBanner";
import MenuFeaturedCombos from "../components/menu/MenuFeaturedCombos";
import MenuCustomerReviews from "../components/menu/MenuCustomerReviews";
import MenuFAQ from "../components/menu/MenuFAQ";

// ─────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────
import { popularProducts } from "../data/homeData";

const ITEMS_PER_PAGE = 8;

const Menu = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortOption, setSortOption] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  // ============================================================
  // FILTER + SEARCH
  // ============================================================

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return popularProducts.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category?.toLowerCase() === activeCategory.toLowerCase();

      const matchesSearch =
        query === "" ||
        product.title?.toLowerCase().includes(query) ||
        product.description?.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  // ============================================================
  // SORTING
  // ============================================================

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];

    switch (sortOption) {
      case "price-low":
        return list.sort((a, b) => a.price - b.price);

      case "price-high":
        return list.sort((a, b) => b.price - a.price);

      case "rating":
        return list.sort(
          (a, b) => (b.rating || 0) - (a.rating || 0)
        );

      default:
        return list;
    }
  }, [filteredProducts, sortOption]);

  // ============================================================
  // PAGINATION
  // ============================================================

  const totalItems = sortedProducts.length;

  const totalPages =
    Math.ceil(totalItems / ITEMS_PER_PAGE) || 1;

  const paginatedProducts = useMemo(() => {
    const startIndex =
      (currentPage - 1) * ITEMS_PER_PAGE;

    const endIndex =
      startIndex + ITEMS_PER_PAGE;

    return sortedProducts.slice(startIndex, endIndex);
  }, [sortedProducts, currentPage]);

  // ============================================================
  // HANDLERS
  // ============================================================

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value) => {
    setSortOption(value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setSortOption("default");
    setCurrentPage(1);
  };

  // ============================================================
  // ACTIVE FILTER CHECK
  // ============================================================

  const hasActiveFilters =
    search !== "" ||
    activeCategory !== "All" ||
    sortOption !== "default";

  // ============================================================
  // UI
  // ============================================================

  return (
    <main className="min-h-screen bg-[#fffaf7] font-poppins">

      {/* ========================================================
          01 — MENU HERO
      ======================================================== */}

      <MenuHero
        search={search}
        setSearch={handleSearchChange}
      />

      {/* ========================================================
          02 — DEALS BANNER
      ======================================================== */}

      <MenuDealsBanner />

      {/* ========================================================
          03 — CATEGORIES
      ======================================================== */}

      <MenuCategories
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />

      {/* ========================================================
          04 — FEATURED COMBOS
          Only show when user isn't searching/filtering
      ======================================================== */}

      {!search && activeCategory === "All" && (
        <MenuFeaturedCombos />
      )}

      {/* ========================================================
          05 — TOOLBAR
      ======================================================== */}

      <MenuToolbar
        activeCategory={activeCategory}
        totalItems={totalItems}
        sortOption={sortOption}
        onSortChange={handleSortChange}
        onClearSearch={handleResetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {/* ========================================================
          06 — PRODUCTS
      ======================================================== */}

      <MenuProductGrid
        products={paginatedProducts}
        activeCategory={activeCategory}
        searchQuery={search}
      />

      {/* ========================================================
          07 — PAGINATION
      ======================================================== */}

      {totalItems > 0 && (
        <MenuPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={ITEMS_PER_PAGE}
          onLoadMore={() =>
            setCurrentPage((prev) => prev + 1)
          }
          onPageChange={(page) =>
            setCurrentPage(page)
          }
        />
      )}

      {/* ========================================================
          08 — CUSTOMER REVIEWS
      ======================================================== */}

      <MenuCustomerReviews />

      {/* ========================================================
          09 — FAQ
      ======================================================== */}

   

      {/* ========================================================
          10 — FINAL CTA
      ======================================================== */}

      <MenuCTA />

    </main>
  );
};

export default Menu;