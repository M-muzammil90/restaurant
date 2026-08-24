import { useState } from "react";

import MenuHero from "../components/menu/MenuHero";
import MenuCategories from "../components/menu/MenuCategories";
import MenuToolbar from "../components/menu/MenuToolbar";
import MenuProductGrid from "../components/menu/MenuProductGrid";
import MenuPagination from "../components/menu/MenuPagination";
import MenuCTA from "../components/menu/MenuCTA";

import { popularProducts } from "../data/homeData";

const Menu = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <main className="min-h-screen bg-[#fffaf7]">

      {/* =====================================================
          HERO
      ====================================================== */}

      <MenuHero
        search={search}
        setSearch={setSearch}
      />

      {/* =====================================================
          CATEGORIES
      ====================================================== */}

      <MenuCategories
        activeCategory={activeCategory}
        onCategoryChange={(category) => {
          setActiveCategory(category);
          setCurrentPage(1);
        }}
      />

      {/* =====================================================
          TOOLBAR
      ====================================================== */}

      <MenuToolbar
        activeCategory={activeCategory}
        totalItems={popularProducts.length}
      />

      {/* =====================================================
          PRODUCTS
      ====================================================== */}

      <MenuProductGrid
        products={popularProducts}
        activeCategory={activeCategory}
      />

      {/* =====================================================
          PAGINATION
      ====================================================== */}

      <MenuPagination
        currentPage={currentPage}
        totalPages={1}
        totalItems={popularProducts.length}
        itemsPerPage={popularProducts.length}
        onLoadMore={() =>
          setCurrentPage((prev) => prev + 1)
        }
      />

      {/* =====================================================
          CTA
      ====================================================== */}

      <MenuCTA />

    </main>
  );
};

export default Menu;