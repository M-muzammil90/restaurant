import { useState, useMemo } from "react";

// Existing Components
import MenuHero from "../components/menu/MenuHero";
import MenuCategories from "../components/menu/MenuCategories";
import MenuToolbar from "../components/menu/MenuToolbar";
import MenuProductGrid from "../components/menu/MenuProductGrid";
import MenuPagination from "../components/menu/MenuPagination";
import MenuCTA from "../components/menu/MenuCTA";

// New Dynamic Sections
import MenuDealsBanner from "../components/menu/MenuDealsBanner";

import MenuFAQ from "../components/menu/MenuFAQ";

// Data
import { popularProducts } from "../data/homeData";

const ITEMS_PER_PAGE = 8;

const Menu = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortOption, setSortOption] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  // 1. FILTERING & SEARCH LOGIC
  const filteredProducts = useMemo(() => {
    return popularProducts.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category?.toLowerCase() === activeCategory.toLowerCase();

      const matchesSearch =
        search.trim() === "" ||
        product.title?.toLowerCase().includes(search.toLowerCase()) ||
        product.description?.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  // 2. SORTING LOGIC
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];

    switch (sortOption) {
      case "price-low":
        return list.sort((a, b) => a.price - b.price);
      case "price-high":
        return list.sort((a, b) => b.price - a.price);
      case "rating":
        return list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      default:
        return list;
    }
  }, [filteredProducts, sortOption]);

  // 3. PAGINATION CALCULATIONS
  const totalItems = sortedProducts.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE) || 1;

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return sortedProducts.slice(0, startIndex + ITEMS_PER_PAGE);
  }, [sortedProducts, currentPage]);

  // Handlers
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setSortOption("default");
    setCurrentPage(1);
  };

  return (
    <main className="min-h-screen bg-[#fffaf7]">
      {/* 1. HERO SECTION */}
      <MenuHero search={search} setSearch={handleSearchChange} />

      {/* 2. PROMOTIONAL DEALS BANNER (NEW SECTION) */}
      <MenuDealsBanner />

      {/* 3. CATEGORIES SWIPER / SLIDER */}
      <MenuCategories
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />

      {/* 4. FEATURED COMBOS & CHEF SPECIALS (NEW SECTION - Conditionally rendered when no search) */}
      {!search && activeCategory === "All" && (
        <MenuFeaturedCombos />
      )}

      {/* 5. TOOLBAR (Counts, Reset, Sorting) */}
      <MenuToolbar
        activeCategory={activeCategory}
        totalItems={totalItems}
        sortOption={sortOption}
        onSortChange={setSortOption}
        onClearSearch={handleResetFilters}
        hasActiveFilters={search !== "" || activeCategory !== "All" || sortOption !== "default"}
      />

      {/* 6. MAIN PRODUCTS GRID */}
      <MenuProductGrid
        products={paginatedProducts}
        activeCategory={activeCategory}
        searchQuery={search}
      />

      {/* 7. PAGINATION / LOAD MORE */}
      {totalItems > 0 && (
        <MenuPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={ITEMS_PER_PAGE}
          onLoadMore={() => setCurrentPage((prev) => prev + 1)}
          onPageChange={(page) => setCurrentPage(page)}
        />
      )}

      {/* 8. SOCIAL PROOF / REVIEWS (NEW SECTION) */}
      <MenuCustomerReviews />

      {/* 9. FREQUENTLY ASKED QUESTIONS (NEW SECTION) */}
      <MenuFAQ />

      {/* 10. CALL TO ACTION */}
      <MenuCTA />
    </main>
  );
};

export default Menu;