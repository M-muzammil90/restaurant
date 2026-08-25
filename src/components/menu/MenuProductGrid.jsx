// src/components/menu/MenuProductGrid.jsx

import ProductCard from "../home/ProductCard";
import Container from "../common/Container";

const MenuProductGrid = ({
  products = [],
  loading = false,
  activeCategory = "All",
}) => {
  // =========================================================
  // CATEGORY FILTER
  // =========================================================

  const filteredProducts =
    activeCategory === "All" || !activeCategory
      ? products
      : products.filter(
          (product) =>
            product.category?.toLowerCase() === activeCategory?.toLowerCase()
        );

  // =========================================================
  // LOADING SKELETON (4 Cards per row on LG+)
  // =========================================================

  if (loading) {
    return (
      <section className="bg-[#fffaf7] py-8 sm:py-10 lg:py-14">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[18px] border border-gray-100 bg-white"
              >
                <div className="h-[190px] animate-pulse bg-gray-200" />

                <div className="space-y-3 p-4">
                  <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200" />
                  <div className="h-3 w-1/2 animate-pulse rounded bg-gray-200" />
                  <div className="h-4 w-1/3 animate-pulse rounded bg-gray-200" />
                  <div className="h-10 w-full animate-pulse rounded-xl bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  // =========================================================
  // EMPTY STATE
  // =========================================================

  if (filteredProducts.length === 0) {
    return (
      <section className="bg-[#fffaf7] py-10 sm:py-14">
        <Container>
          <div className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-dashed border-gray-200 bg-white px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ed1c24] text-2xl text-white shadow-md shadow-[#ed1c24]/20">
              🍽️
            </div>

            <h3 className="mt-5 text-lg font-extrabold text-[#222]">
              Nothing delicious here yet
            </h3>

            <p className="mt-2 max-w-md text-xs leading-6 text-gray-400 sm:text-sm">
              We couldn't find any items in this category.
              Try another category and discover something delicious.
            </p>
          </div>
        </Container>
      </section>
    );
  }

  // =========================================================
  // PRODUCTS GRID (4 Cards per row on LG+)
  // =========================================================

  return (
    <section className="bg-[#fffaf7] py-8 sm:py-10 lg:py-14">
      <Container>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id || product._id}
              product={product}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default MenuProductGrid;