import { useState } from "react";

import MenuHero from "../components/menu/MenuHero";
import MenuCategories from "../components/menu/MenuCategories";
import MenuToolbar from "../components/menu/MenuToolbar";
import MenuProductGrid from "../components/menu/MenuProductGrid";

const Menu = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <main className="min-h-screen bg-[#fffaf7]">

      {/* Hero */}
      <MenuHero
        search={search}
        setSearch={setSearch}
      />

      {/* Categories */}
      <MenuCategories
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Toolbar */}
      <MenuToolbar
        activeCategory={activeCategory}
        totalItems={48}
      />

      {/* Products */}
      <MenuProductGrid
        activeCategory={activeCategory}
      />

    </main>
  );
};

export default Menu;