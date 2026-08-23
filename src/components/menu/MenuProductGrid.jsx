import ProductCard from "../home/ProductCard";
import Container from "../common/Container";

const MenuProductGrid = ({
  products = [],
  loading = false,
  activeCategory = "All",
}) => {
  // ---------------------------------------------------------
  // Demo Products
  // Remove these when API is connected
  // ---------------------------------------------------------
  const demoProducts = [
    {
      id: 1,
      name: "Classic Beef Burger",
      category: "Burgers",
      price: 799,
      oldPrice: 899,
      rating: 4.9,
      reviews: 124,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=600&fit=crop&auto=format",
      badge: "Popular",
    },
    {
      id: 2,
      name: "Pepperoni Pizza",
      category: "Pizza",
      price: 1299,
      oldPrice: 1499,
      rating: 4.8,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop&auto=format",
      badge: "Best Seller",
    },
    {
      id: 3,
      name: "Crispy Chicken",
      category: "Chicken",
      price: 899,
      rating: 4.7,
      reviews: 86,
      image:
        "https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=600&h=600&fit=crop&auto=format",
      badge: "Hot",
    },
    {
      id: 4,
      name: "Chicken Cheese Roll",
      category: "Rolls",
      price: 499,
      oldPrice: 599,
      rating: 4.8,
      reviews: 71,
      image:
        "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=600&fit=crop&auto=format",
      badge: "Popular",
    },
    {
      id: 5,
      name: "Spicy Chicken Wings",
      category: "Wings",
      price: 699,
      rating: 4.6,
      reviews: 65,
      image:
        "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600&h=600&fit=crop&auto=format",
      badge: "Hot",
    },
    {
      id: 6,
      name: "Chocolate Cake",
      category: "Desserts",
      price: 599,
      oldPrice: 699,
      rating: 4.9,
      reviews: 54,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop&auto=format",
      badge: "New",
    },
    {
      id: 7,
      name: "Chocolate Shake",
      category: "Shakes",
      price: 449,
      rating: 4.8,
      reviews: 43,
      image:
        "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=600&fit=crop&auto=format",
      badge: "Popular",
    },
    {
      id: 8,
      name: "Fresh Lemon Drink",
      category: "Drinks",
      price: 299,
      rating: 4.5,
      reviews: 38,
      image:
        "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&h=600&fit=crop&auto=format",
      badge: "Fresh",
    },
  ];

  const productList =
    products.length > 0 ? products : demoProducts;

  // ---------------------------------------------------------
  // Category Filter
  // ---------------------------------------------------------
  const filteredProducts =
    activeCategory === "All"
      ? productList
      : productList.filter(
          (product) =>
            product.category?.toLowerCase() ===
            activeCategory.toLowerCase()
        );

  // ---------------------------------------------------------
  // Loading Skeleton
  // ---------------------------------------------------------
  if (loading) {
    return (
      <section className="bg-[#fffaf7] py-8 sm:py-10 lg:py-12">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white"
              >
                <div className="aspect-[4/3] animate-pulse bg-gray-200" />

                <div className="space-y-3 p-4">
                  <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200" />

                  <div className="h-3 w-1/2 animate-pulse rounded bg-gray-200" />

                  <div className="h-10 w-full animate-pulse rounded-xl bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-[#fffaf7] pb-12 pt-2 sm:pb-16 lg:pb-20">
      <Container>

        {/* =====================================================
            RESULTS INFO
        ====================================================== */}

        {filteredProducts.length > 0 && (
          <div className="mb-5 flex items-center justify-between">
            <p className="text-xs text-gray-400 sm:text-sm">
              Showing{" "}
              <span className="font-bold text-[#222]">
                {filteredProducts.length}
              </span>{" "}
              delicious items
            </p>

            <div className="hidden h-px flex-1 bg-gray-100 sm:ml-6 sm:block" />
          </div>
        )}


        {/* =====================================================
            PRODUCT GRID
        ====================================================== */}

        {filteredProducts.length > 0 ? (
          <div
            className="
              grid
              grid-cols-1
              gap-5
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
              xl:gap-6
            "
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id || product._id}
                product={product}
              />
            ))}
          </div>
        ) : (
          /* ===================================================
             EMPTY STATE
          ==================================================== */

          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-dashed border-gray-200 bg-white px-6 text-center">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ed1c24]/10 text-2xl">
              🍽️
            </div>

            <h3 className="mt-5 text-lg font-bold text-[#222]">
              No items found
            </h3>

            <p className="mt-2 max-w-sm text-xs leading-6 text-gray-400 sm:text-sm">
              We couldn't find any items in this category.
              Try another category or search for something delicious.
            </p>

          </div>
        )}

      </Container>
    </section>
  );
};

export default MenuProductGrid;