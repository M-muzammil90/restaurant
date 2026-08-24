// src/pages/menu/ProductDetails.jsx

import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../../context/CartContext";

import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  Truck,
  Clock3,
  ShieldCheck,
  Heart,
  ChevronRight,
  Check,
  Flame,
  PackageCheck,
} from "lucide-react";

import Container from "../../components/common/Container";
import { popularProducts } from "../../data/homeData";

const ProductDetails = () => {
  const { id } = useParams();
  
  // ✅ Moved inside the component body
  const { addToCart } = useCart();

  const product = popularProducts.find(
    (item) => String(item.id) === String(id)
  );

  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);

  if (!product) {
    return (
      <main className="min-h-screen bg-[#fffaf7]">
        <Container>
          <div className="flex min-h-[70vh] items-center justify-center">
            <div className="w-full max-w-md rounded-[28px] border border-gray-100 bg-white p-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#ed1c24]/10 text-3xl">
                🍔
              </div>

              <h1 className="mt-6 text-2xl font-black text-[#171717]">
                Product Not Found
              </h1>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Sorry, this delicious item is currently unavailable.
              </p>

              <Link
                to="/menu"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#ed1c24] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#c91017]"
              >
                <ArrowLeft size={17} />
                Back to Menu
              </Link>
            </div>
          </div>
        </Container>
      </main>
    );
  }

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  // ✅ Handle adding to cart with current quantity
  const handleAddToCart = () => {
    addToCart(product, quantity);
    // Optional: You can add a toast notification or feedback here if desired
  };

  const totalPrice = product.price * quantity;

  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100
        )
      : null;

  return (
    <main className="min-h-screen bg-[#fffaf7]">

      {/* =====================================================
          BREADCRUMB
      ===================================================== */}

      <div className="border-b border-gray-100 bg-white">
        <Container>
          <div className="flex h-12 items-center gap-2 text-xs text-gray-400">
            <Link
              to="/"
              className="transition hover:text-[#ed1c24]"
            >
              Home
            </Link>

            <ChevronRight size={13} />

            <Link
              to="/menu"
              className="transition hover:text-[#ed1c24]"
            >
              Menu
            </Link>

            <ChevronRight size={13} />

            <span className="max-w-[180px] truncate font-semibold text-gray-700">
              {product.name}
            </span>
          </div>
        </Container>
      </div>

      {/* =====================================================
          PRODUCT AREA
      ===================================================== */}

      <section className="py-6 sm:py-8 lg:py-10">
        <Container>

          {/* Back */}
          <Link
            to="/menu"
            className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-gray-500 transition hover:text-[#ed1c24]"
          >
            <ArrowLeft size={16} />
            Back to Menu
          </Link>

          {/* =================================================
              MAIN CARD
          ================================================= */}

          <div className="overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-[0_15px_45px_rgba(0,0,0,0.055)]">

            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">

              {/* =================================================
                  IMAGE SIDE
              ================================================= */}

              <div className="relative min-h-[400px] overflow-hidden bg-[#ed1c24] sm:min-h-[480px] lg:min-h-[560px]">

                {/* Decorative circles */}
                <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border-[38px] border-white/[0.06]" />

                <div className="absolute -bottom-28 -right-24 h-80 w-80 rounded-full border-[42px] border-white/[0.06]" />

                {/* Discount */}
                {discount && (
                  <div className="absolute left-5 top-5 z-20 flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[10px] font-black text-[#ed1c24] shadow-lg sm:left-6 sm:top-6">
                    <Flame
                      size={13}
                      fill="currentColor"
                    />
                    {discount}% OFF
                  </div>
                )}

                {/* Wishlist */}
                <button
                  type="button"
                  onClick={() => setIsLiked((prev) => !prev)}
                  className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600 shadow-lg transition hover:scale-105 sm:right-6 sm:top-6"
                  aria-label="Add to wishlist"
                >
                  <Heart
                    size={18}
                    className={
                      isLiked
                        ? "fill-[#ed1c24] text-[#ed1c24]"
                        : ""
                    }
                  />
                </button>

                {/* Product image */}
                <div className="flex h-full min-h-[400px] items-center justify-center px-8 py-12 sm:min-h-[480px] sm:px-12 lg:min-h-[560px] lg:px-14">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="relative z-10 max-h-[390px] w-full object-contain drop-shadow-[0_25px_25px_rgba(0,0,0,0.25)] transition duration-500 hover:scale-[1.04] sm:max-h-[430px]"
                  />
                </div>

                {/* Image info */}
                <div className="absolute bottom-5 left-5 right-5 z-20 sm:bottom-6 sm:left-6 sm:right-6">
                  <div className="grid grid-cols-3 divide-x divide-white/20 rounded-2xl border border-white/20 bg-black/20 px-2 py-3 text-white backdrop-blur-md">

                    <div className="px-2">
                      <p className="text-[8px] font-bold uppercase tracking-wider text-white/50">
                        Category
                      </p>

                      <p className="mt-1 truncate text-xs font-black">
                        {product.category || "Food"}
                      </p>
                    </div>

                    <div className="px-3">
                      <p className="text-[8px] font-bold uppercase tracking-wider text-white/50">
                        Prep Time
                      </p>

                      <p className="mt-1 text-xs font-black">
                        {product.prepTime || 25} min
                      </p>
                    </div>

                    <div className="px-3">
                      <p className="text-[8px] font-bold uppercase tracking-wider text-white/50">
                        Calories
                      </p>

                      <p className="mt-1 text-xs font-black">
                        {product.calories || "—"} kcal
                      </p>
                    </div>

                  </div>
                </div>
              </div>

              {/* =================================================
                  RIGHT DETAILS
              ================================================= */}

              <div className="flex flex-col p-5 sm:p-7 lg:p-8 xl:p-9">

                {/* Category */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#fff3f3] px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.14em] text-[#ed1c24]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ed1c24]" />
                    {product.category || "Special"}
                  </span>

                  {product.isPopular && (
                    <span className="flex items-center gap-1 text-[9px] font-black uppercase tracking-wide text-[#c99500]">
                      <Flame
                        size={12}
                        fill="currentColor"
                      />
                      Popular
                    </span>
                  )}
                </div>

                {/* Title */}
                <h1 className="mt-4 max-w-lg text-[30px] font-black leading-[1.08] tracking-tight text-[#171717] sm:text-[36px] lg:text-[38px]">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={15}
                        className={
                          star <= Math.round(product.rating || 0)
                            ? "fill-[#f2b705] text-[#f2b705]"
                            : "text-gray-200"
                        }
                      />
                    ))}
                  </div>

                  <span className="text-xs font-black text-gray-800">
                    {product.rating || "0.0"}
                  </span>

                  <span className="text-xs text-gray-400">
                    ({product.reviews || 0} reviews)
                  </span>
                </div>

                {/* Divider */}
                <div className="my-5 h-px bg-gray-100" />

                {/* Price */}
                <div className="flex items-center gap-3">
                  <span className="text-[30px] font-black tracking-tight text-[#ed1c24]">
                    Rs.{" "}
                    {Number(product.price).toLocaleString("en-PK")}
                  </span>

                  {product.oldPrice && (
                    <span className="text-sm font-semibold text-gray-400 line-through">
                      Rs.{" "}
                      {Number(product.oldPrice).toLocaleString("en-PK")}
                    </span>
                  )}

                  {discount && (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-black text-emerald-600">
                      SAVE {discount}%
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="mt-4 max-w-lg text-[13px] leading-6 text-gray-500">
                  {product.description}
                </p>

                {/* =================================================
                    MINI FEATURES
                ================================================= */}

                <div className="mt-5 grid grid-cols-2 gap-2.5">

                  <div className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50/60 p-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#ed1c24] shadow-sm">
                      <PackageCheck size={15} />
                    </div>

                    <div>
                      <p className="text-[9px] font-black text-gray-900">
                        Fresh Quality
                      </p>

                      <p className="mt-0.5 text-[8px] text-gray-400">
                        Premium ingredients
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50/60 p-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#ed1c24] shadow-sm">
                      <ShieldCheck size={15} />
                    </div>

                    <div>
                      <p className="text-[9px] font-black text-gray-900">
                        Quality Assured
                      </p>

                      <p className="mt-0.5 text-[8px] text-gray-400">
                        Made with care
                      </p>
                    </div>
                  </div>

                </div>

                {/* =================================================
                    INGREDIENTS
                ================================================= */}

                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black text-gray-900">
                      What's inside
                    </h3>

                    <span className="text-[8px] font-bold uppercase tracking-wider text-gray-400">
                      Ingredients
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {[
                      "Fresh Ingredients",
                      "Premium Cheese",
                      "Signature Sauce",
                      "Fresh Vegetables",
                    ].map((ingredient) => (
                      <span
                        key={ingredient}
                        className="inline-flex items-center gap-1 rounded-full border border-gray-100 bg-gray-50 px-2.5 py-1.5 text-[8px] font-bold text-gray-600"
                      >
                        <Check
                          size={9}
                          className="text-[#ed1c24]"
                        />
                        {ingredient}
                      </span>
                    ))}
                  </div>
                </div>

                {/* =================================================
                    ORDER AREA
                ================================================= */}

                <div className="mt-6">

                  <div className="flex gap-2.5">

                    {/* Quantity */}
                    <div className="flex h-12 w-[116px] shrink-0 items-center justify-between rounded-xl border border-gray-200 bg-white px-1">
                      <button
                        type="button"
                        onClick={decreaseQuantity}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-[#fff3f3] hover:text-[#ed1c24]"
                      >
                        <Minus size={15} />
                      </button>

                      <span className="text-sm font-black text-gray-900">
                        {quantity}
                      </span>

                      <button
                        type="button"
                        onClick={increaseQuantity}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-[#fff3f3] hover:text-[#ed1c24]"
                      >
                        <Plus size={15} />
                      </button>
                    </div>

                    {/* Cart Button */}
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#ed1c24] px-4 text-xs font-black text-white shadow-[0_8px_20px_rgba(237,28,36,0.18)] transition-all hover:-translate-y-0.5 hover:bg-[#c91017] active:translate-y-0"
                    >
                      <ShoppingCart size={16} />
                      Add to Cart
                    </button>

                  </div>

                  {/* Order Total */}
                  <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#fff7f7] px-4 py-3">
                    <div>
                      <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400">
                        Order Total
                      </p>

                      <p className="mt-0.5 max-w-[170px] truncate text-[9px] font-semibold text-gray-500">
                        {quantity} × {product.name}
                      </p>
                    </div>

                    <span className="text-lg font-black text-[#ed1c24]">
                      Rs.{" "}
                      {Number(totalPrice).toLocaleString("en-PK")}
                    </span>
                  </div>
                </div>

                {/* =================================================
                    DELIVERY
                ================================================= */}

                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-gray-100 pt-5">

                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff3f3] text-[#ed1c24]">
                      <Truck size={15} />
                    </div>

                    <p className="mt-2 text-[9px] font-black text-gray-900">
                      Fast Delivery
                    </p>

                    <p className="mt-0.5 text-[8px] text-gray-400">
                      25–35 min
                    </p>
                  </div>

                  <div className="flex flex-col items-center border-x border-gray-100 text-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff7df] text-[#c99500]">
                      <Clock3 size={15} />
                    </div>

                    <p className="mt-2 text-[9px] font-black text-gray-900">
                      Freshly Made
                    </p>

                    <p className="mt-0.5 text-[8px] text-gray-400">
                      Made to order
                    </p>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                      <ShieldCheck size={15} />
                    </div>

                    <p className="mt-2 text-[9px] font-black text-gray-900">
                      Safe & Secure
                    </p>

                    <p className="mt-0.5 text-[8px] text-gray-400">
                      Quality assured
                    </p>
                  </div>

                </div>

              </div>
            </div>
          </div>

          {/* =====================================================
              TRUST BAR
          ===================================================== */}

          <div className="mt-4 grid overflow-hidden rounded-2xl border border-gray-100 bg-white sm:grid-cols-3">

            <div className="flex items-center gap-3 border-b border-gray-100 p-4 sm:border-b-0 sm:border-r">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fff3f3] text-[#ed1c24]">
                <Truck size={16} />
              </div>

              <div>
                <p className="text-[10px] font-black text-gray-900">
                  Fast Delivery
                </p>

                <p className="mt-0.5 text-[9px] text-gray-400">
                  Hot & fresh at your door
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 border-b border-gray-100 p-4 sm:border-b-0 sm:border-r">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fff7df] text-[#c99500]">
                <Star
                  size={16}
                  fill="currentColor"
                />
              </div>

              <div>
                <p className="text-[10px] font-black text-gray-900">
                  Customer Loved
                </p>

                <p className="mt-0.5 text-[9px] text-gray-400">
                  Rated {product.rating || "4.8"} / 5
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <ShieldCheck size={16} />
              </div>

              <div>
                <p className="text-[10px] font-black text-gray-900">
                  Quality Promise
                </p>

                <p className="mt-0.5 text-[9px] text-gray-400">
                  Fresh ingredients guaranteed
                </p>
              </div>
            </div>

          </div>

        </Container>
      </section>
    </main>
  );
};

export default ProductDetails;