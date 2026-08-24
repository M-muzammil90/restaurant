import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  ShieldCheck,
  Clock3,
  ChevronRight,
  UtensilsCrossed,
} from "lucide-react";

import Container from "../../components/common/Container";
import { useCart } from "../../context/CartContext";

const Cart = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    subtotal,
    deliveryFee,
    grandTotal,
  } = useCart();

  // =========================================================
  // EMPTY CART
  // =========================================================

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-[#fffaf7]">
        {/* Breadcrumb */}
        <section className="border-b border-gray-100 bg-white">
          <Container>
            <div className="flex h-14 items-center gap-2 text-xs font-medium text-gray-400">
              <Link
                to="/"
                className="transition hover:text-[#ed1c24]"
              >
                Home
              </Link>

              <ChevronRight size={14} />

              <span className="font-semibold text-gray-700">
                Cart
              </span>
            </div>
          </Container>
        </section>

        {/* Empty State */}
        <section className="flex min-h-[70vh] items-center py-16">
          <Container>
            <div className="mx-auto w-full max-w-lg text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#fff1f1] text-[#ed1c24]">
                <ShoppingBag size={38} strokeWidth={1.8} />
              </div>

              <h1 className="mt-7 font-poppins text-3xl font-black tracking-tight text-[#171717]">
                Your cart is empty
              </h1>

              <p className="mx-auto mt-3 max-w-md font-poppins text-sm leading-6 text-gray-500">
                Looks like you haven't added anything delicious
                to your cart yet. Explore our menu and find your
                favorite meal.
              </p>

              <Link
                to="/menu"
                className="
                  mt-7
                  inline-flex
                  items-center
                  gap-2
                  rounded-xl
                  bg-[#ed1c24]
                  px-6
                  py-3.5
                  font-poppins
                  text-xs
                  font-extrabold
                  text-white
                  shadow-[0_10px_25px_rgba(237,28,36,0.20)]
                  transition-all
                  hover:-translate-y-0.5
                  hover:bg-[#c91017]
                "
              >
                <UtensilsCrossed size={16} />
                Explore Menu
              </Link>
            </div>
          </Container>
        </section>
      </main>
    );
  }

  // =========================================================
  // CART
  // =========================================================

  return (
    <main className="min-h-screen bg-[#fffaf7]">
      {/* =====================================================
          BREADCRUMB
      ====================================================== */}

      <section className="border-b border-gray-100 bg-white">
        <Container>
          <div className="flex h-14 items-center gap-2 text-xs font-medium text-gray-400">
            <Link
              to="/"
              className="transition hover:text-[#ed1c24]"
            >
              Home
            </Link>

            <ChevronRight size={14} />

            <span className="font-semibold text-gray-700">
              Cart
            </span>
          </div>
        </Container>
      </section>

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <section className="py-8 sm:py-10 lg:py-12">
        <Container>
          {/* Header */}
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-poppins text-[10px] font-black uppercase tracking-[0.18em] text-[#ed1c24]">
                Your Order
              </p>

              <h1 className="mt-1.5 font-poppins text-3xl font-black tracking-tight text-[#171717] sm:text-4xl">
                Shopping Cart
              </h1>

              <p className="mt-2 font-poppins text-sm text-gray-500">
                Review your items before checkout.
              </p>
            </div>

            <Link
              to="/menu"
              className="
                inline-flex
                items-center
                gap-2
                self-start
                rounded-xl
                border
                border-gray-200
                bg-white
                px-4
                py-2.5
                font-poppins
                text-xs
                font-bold
                text-gray-600
                transition
                hover:border-[#ed1c24]
                hover:text-[#ed1c24]
                sm:self-auto
              "
            >
              <ArrowLeft size={15} />
              Continue Shopping
            </Link>
          </div>

          {/* =================================================
              MAIN GRID
          ================================================= */}

          <div className="grid gap-5 lg:grid-cols-[1fr_370px] xl:grid-cols-[1fr_390px]">
            {/* =================================================
                LEFT — CART ITEMS
            ================================================= */}

            <div className="min-w-0">
              <div className="overflow-hidden rounded-[24px] border border-gray-100 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
                {/* Items Header */}
                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
                  <div>
                    <h2 className="font-poppins text-sm font-black text-[#171717]">
                      Your Items
                    </h2>

                    <p className="mt-0.5 font-poppins text-[10px] text-gray-400">
                      {cartItems.length}{" "}
                      {cartItems.length === 1
                        ? "item"
                        : "items"}{" "}
                      in your cart
                    </p>
                  </div>

                  <ShoppingBag
                    size={18}
                    className="text-[#ed1c24]"
                  />
                </div>

                {/* Items */}
                <div className="divide-y divide-gray-100">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 sm:p-5"
                    >
                      <div className="flex gap-4">
                        {/* Image */}
                        <Link
                          to={`/product/${item.id}`}
                          className="
                            flex
                            h-24
                            w-24
                            shrink-0
                            items-center
                            justify-center
                            overflow-hidden
                            rounded-2xl
                            bg-[#fff5f2]
                            sm:h-28
                            sm:w-28
                          "
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="
                              h-full
                              w-full
                              object-contain
                              p-2
                              transition-transform
                              duration-300
                              hover:scale-105
                            "
                          />
                        </Link>

                        {/* Details */}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="mb-1 font-poppins text-[9px] font-black uppercase tracking-[0.12em] text-[#ed1c24]">
                                {item.category || "Food"}
                              </p>

                              <Link
                                to={`/product/${item.id}`}
                                className="
                                  line-clamp-2
                                  font-poppins
                                  text-sm
                                  font-black
                                  leading-5
                                  text-[#171717]
                                  transition
                                  hover:text-[#ed1c24]
                                  sm:text-base
                                "
                              >
                                {item.name}
                              </Link>

                              <p className="mt-1 font-poppins text-xs font-semibold text-gray-500">
                                Rs.{" "}
                                {Number(
                                  item.price
                                ).toLocaleString(
                                  "en-PK"
                                )}{" "}
                                each
                              </p>
                            </div>

                            {/* Remove */}
                            <button
                              type="button"
                              onClick={() =>
                                removeFromCart(item.id)
                              }
                              className="
                                flex
                                h-8
                                w-8
                                shrink-0
                                items-center
                                justify-center
                                rounded-lg
                                text-gray-400
                                transition
                                hover:bg-red-50
                                hover:text-[#ed1c24]
                              "
                              aria-label={`Remove ${item.name}`}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>

                          {/* Bottom */}
                          <div className="mt-4 flex items-center justify-between gap-3">
                            {/* Quantity */}
                            <div
                              className="
                                flex
                                h-9
                                items-center
                                rounded-xl
                                border
                                border-gray-200
                                bg-white
                                px-1
                              "
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  decreaseQuantity(
                                    item.id
                                  )
                                }
                                className="
                                  flex
                                  h-7
                                  w-7
                                  items-center
                                  justify-center
                                  rounded-lg
                                  text-gray-500
                                  transition
                                  hover:bg-[#fff1f1]
                                  hover:text-[#ed1c24]
                                "
                                aria-label="Decrease quantity"
                              >
                                <Minus size={13} />
                              </button>

                              <span className="min-w-[28px] text-center font-poppins text-xs font-black text-gray-900">
                                {item.quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  increaseQuantity(
                                    item.id
                                  )
                                }
                                className="
                                  flex
                                  h-7
                                  w-7
                                  items-center
                                  justify-center
                                  rounded-lg
                                  text-gray-500
                                  transition
                                  hover:bg-[#fff1f1]
                                  hover:text-[#ed1c24]
                                "
                                aria-label="Increase quantity"
                              >
                                <Plus size={13} />
                              </button>
                            </div>

                            {/* Item Total */}
                            <p className="font-poppins text-base font-black text-[#ed1c24]">
                              Rs.{" "}
                              {Number(
                                item.price *
                                  item.quantity
                              ).toLocaleString(
                                "en-PK"
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust Features */}
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                    <Truck size={17} />
                  </div>

                  <div>
                    <p className="font-poppins text-[10px] font-black text-gray-900">
                      Fast Delivery
                    </p>

                    <p className="mt-0.5 font-poppins text-[9px] text-gray-400">
                      25–35 minutes
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fff7df] text-[#c99500]">
                    <Clock3 size={17} />
                  </div>

                  <div>
                    <p className="font-poppins text-[10px] font-black text-gray-900">
                      Freshly Prepared
                    </p>

                    <p className="mt-0.5 font-poppins text-[9px] text-gray-400">
                      Made after order
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <ShieldCheck size={17} />
                  </div>

                  <div>
                    <p className="font-poppins text-[10px] font-black text-gray-900">
                      Secure Order
                    </p>

                    <p className="mt-0.5 font-poppins text-[9px] text-gray-400">
                      Quality guaranteed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* =================================================
                RIGHT — ORDER SUMMARY
            ================================================= */}

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="overflow-hidden rounded-[24px] border border-gray-100 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.05)]">
                {/* Header */}
                <div className="border-b border-gray-100 px-5 py-5">
                  <h2 className="font-poppins text-lg font-black text-[#171717]">
                    Order Summary
                  </h2>

                  <p className="mt-1 font-poppins text-[10px] text-gray-400">
                    Review your total before checkout.
                  </p>
                </div>

                {/* Summary */}
                <div className="space-y-4 px-5 py-5">
                  <div className="flex items-center justify-between">
                    <span className="font-poppins text-xs font-medium text-gray-500">
                      Subtotal
                    </span>

                    <span className="font-poppins text-xs font-bold text-gray-900">
                      Rs.{" "}
                      {Number(subtotal).toLocaleString(
                        "en-PK"
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-poppins text-xs font-medium text-gray-500">
                      Delivery Fee
                    </span>

                    <span className="font-poppins text-xs font-bold text-gray-900">
                      Rs.{" "}
                      {Number(
                        deliveryFee
                      ).toLocaleString("en-PK")}
                    </span>
                  </div>

                  <div className="h-px bg-gray-100" />

                  <div className="flex items-end justify-between">
                    <div>
                      <p className="font-poppins text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Grand Total
                      </p>

                      <p className="mt-1 font-poppins text-xl font-black text-[#ed1c24]">
                        Rs.{" "}
                        {Number(
                          grandTotal
                        ).toLocaleString("en-PK")}
                      </p>
                    </div>

                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-poppins text-[9px] font-black text-emerald-600">
                      Final Total
                    </span>
                  </div>
                </div>

                {/* Checkout */}
                <div className="border-t border-gray-100 bg-[#fffaf7] p-5">
                  <button
                    type="button"
                    onClick={() => navigate("/checkout")}
                    className="
                      flex
                      w-full
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      bg-[#ed1c24]
                      py-3.5
                      font-poppins
                      text-xs
                      font-black
                      text-white
                      shadow-[0_10px_25px_rgba(237,28,36,0.20)]
                      transition-all
                      duration-200
                      hover:-translate-y-0.5
                      hover:bg-[#c91017]
                      hover:shadow-[0_14px_30px_rgba(237,28,36,0.25)]
                      active:translate-y-0
                    "
                  >
                    <Link
  to="/checkout"
  className="flex w-full items-center justify-center rounded-xl bg-[#ed1c24] py-3.5 text-sm font-black text-white transition hover:bg-[#c91017]"
>
  Proceed to Checkout
  <ChevronRight size={16} />
</Link>
        
                    
                  </button>

                  <Link
                    to="/menu"
                    className="
                      mt-2.5
                      flex
                      w-full
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-gray-200
                      bg-white
                      py-3.5
                      font-poppins
                      text-xs
                      font-bold
                      text-gray-600
                      transition
                      hover:border-[#ed1c24]
                      hover:text-[#ed1c24]
                    "
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>

              {/* Delivery Note */}
              <div className="mt-3 rounded-2xl border border-[#f4e1d8] bg-[#fff7f2] p-4">
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#ed1c24] shadow-sm">
                    <Truck size={15} />
                  </div>

                  <div>
                    <p className="font-poppins text-[10px] font-black text-gray-900">
                      Delivery Information
                    </p>

                    <p className="mt-1 font-poppins text-[9px] leading-4 text-gray-500">
                      Your order will be freshly prepared
                      and delivered within approximately
                      25–35 minutes.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default Cart;