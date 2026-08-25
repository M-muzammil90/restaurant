import React from "react";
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
  Sparkles,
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
  // EMPTY CART STATE
  // =========================================================
  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-neutral-50/60 pb-20">
        {/* Breadcrumb */}
        <section className="border-b border-neutral-100 bg-white shadow-xs">
          <Container>
            <div className="flex h-14 items-center gap-2 text-xs font-medium text-neutral-400">
              <Link
                to="/"
                className="transition-colors hover:text-[#ed1c24]"
              >
                Home
              </Link>
              <ChevronRight size={14} className="text-neutral-300" />
              <span className="font-semibold text-neutral-800">Cart</span>
            </div>
          </Container>
        </section>

        {/* Empty State Body */}
        <section className="flex min-h-[65vh] items-center py-16">
          <Container>
            <div className="mx-auto w-full max-w-md text-center">
              <div className="relative mx-auto flex h-28 w-28 items-center justify-center rounded-3xl bg-red-50 text-[#ed1c24] ring-8 ring-red-50/50">
                <ShoppingBag size={42} strokeWidth={1.75} />
                <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#ed1c24] text-white">
                  <Sparkles size={12} />
                </span>
              </div>

              <h1 className="mt-8 font-poppins text-3xl font-black tracking-tight text-neutral-900">
                Your cart is empty
              </h1>

              <p className="mx-auto mt-3 max-w-sm font-poppins text-sm leading-relaxed text-neutral-500">
                Looks like you haven't added anything delicious to your cart yet. Explore our menu and grab something warm!
              </p>

              <Link
                to="/menu"
                className="mt-8 inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#ed1c24] px-7 py-4 font-poppins text-xs font-bold text-white shadow-lg shadow-red-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c91017] hover:shadow-xl hover:shadow-red-500/30 active:translate-y-0"
              >
                <UtensilsCrossed size={16} />
                Explore Our Menu
              </Link>
            </div>
          </Container>
        </section>
      </main>
    );
  }

  // =========================================================
  // ACTIVE CART STATE
  // =========================================================
  return (
    <main className="min-h-screen bg-neutral-50/60 pb-20 mt-10">
      {/* Breadcrumb */}
      <section className="border-b border-neutral-100 bg-white shadow-xs">
        <Container>
          <div className="flex h-14 items-center gap-2 text-xs font-medium text-neutral-400">
            <Link
              to="/"
              className="transition-colors hover:text-[#ed1c24]"
            >
              Home
            </Link>
            <ChevronRight size={14} className="text-neutral-300" />
            <span className="font-semibold text-neutral-800">Cart</span>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-8 sm:py-10 lg:py-12">
        <Container>
          {/* Header */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block font-poppins text-[11px] font-black uppercase tracking-widest text-[#ed1c24]">
                Your Order Summary
              </span>
              <h1 className="mt-1 font-poppins text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
                Shopping Cart
              </h1>
              <p className="mt-1.5 font-poppins text-sm text-neutral-500">
                Review your items and adjust quantities before checking out.
              </p>
            </div>

            <Link
              to="/menu"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-neutral-200 bg-white px-4 py-2.5 font-poppins text-xs font-bold text-neutral-700 shadow-xs transition-all hover:border-[#ed1c24] hover:text-[#ed1c24] sm:self-auto"
            >
              <ArrowLeft size={15} />
              Continue Shopping
            </Link>
          </div>

          {/* Grid Layout */}
          <div className="grid gap-6 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_400px]">
            {/* Left Side — Items List */}
            <div className="min-w-0 space-y-4">
              <div className="overflow-hidden rounded-3xl border border-neutral-100 bg-white shadow-sm">
                {/* List Header */}
                <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-4.5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-[#ed1c24]">
                      <ShoppingBag size={16} />
                    </div>
                    <div>
                      <h2 className="font-poppins text-sm font-black text-neutral-900">
                        Selected Items
                      </h2>
                      <p className="text-[11px] font-medium text-neutral-400">
                        {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in cart
                      </p>
                    </div>
                  </div>
                </div>

                {/* Items Iterate */}
                <div className="divide-y divide-neutral-100">
                  {cartItems.map((item) => (
                    <div key={item.id} className="p-4 sm:p-5 transition-colors hover:bg-neutral-50/40">
                      <div className="flex gap-4">
                        {/* Thumbnail */}
                        <Link
                          to={`/product/${item.id}`}
                          className="group relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-neutral-100/70 p-2 sm:h-28 sm:w-28"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                        </Link>

                        {/* Content */}
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <span className="text-[10px] font-black uppercase tracking-wider text-[#ed1c24]">
                                  {item.category || "Food"}
                                </span>
                                <Link
                                  to={`/product/${item.id}`}
                                  className="mt-0.5 block line-clamp-1 font-poppins text-base font-bold text-neutral-900 transition-colors hover:text-[#ed1c24]"
                                >
                                  {item.name}
                                </Link>
                                <p className="mt-0.5 font-poppins text-xs font-semibold text-neutral-400">
                                  Rs. {Number(item.price).toLocaleString("en-PK")} each
                                </p>
                              </div>

                              {/* Remove Button */}
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.id)}
                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-600"
                                aria-label={`Remove ${item.name}`}
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>

                          {/* Quantity & Item Subtotal */}
                          <div className="mt-4 flex items-center justify-between gap-3">
                            <div className="flex h-9 items-center rounded-xl border border-neutral-200 bg-white p-1">
                              <button
                                type="button"
                                onClick={() => decreaseQuantity(item.id)}
                                className="flex h-7 w-7 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
                                aria-label="Decrease quantity"
                              >
                                <Minus size={13} />
                              </button>

                              <span className="min-w-[32px] text-center font-poppins text-xs font-bold text-neutral-900">
                                {item.quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() => increaseQuantity(item.id)}
                                className="flex h-7 w-7 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
                                aria-label="Increase quantity"
                              >
                                <Plus size={13} />
                              </button>
                            </div>

                            <p className="font-poppins text-base font-black text-neutral-900">
                              Rs. {Number(item.price * item.quantity).toLocaleString("en-PK")}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust Features Badges */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="flex items-center gap-3.5 rounded-2xl border border-neutral-100 bg-white p-4 shadow-xs">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#ed1c24]">
                    <Truck size={18} />
                  </div>
                  <div>
                    <p className="font-poppins text-xs font-bold text-neutral-900">Fast Delivery</p>
                    <p className="font-poppins text-[10px] font-medium text-neutral-400">25–35 mins estimated</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl border border-neutral-100 bg-white p-4 shadow-xs">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Clock3 size={18} />
                  </div>
                  <div>
                    <p className="font-poppins text-xs font-bold text-neutral-900">Fresh & Hot</p>
                    <p className="font-poppins text-[10px] font-medium text-neutral-400">Prepared on order</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl border border-neutral-100 bg-white p-4 shadow-xs">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <p className="font-poppins text-xs font-bold text-neutral-900">100% Quality</p>
                    <p className="font-poppins text-[10px] font-medium text-neutral-400">Guaranteed freshness</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side — Order Summary */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="overflow-hidden rounded-3xl border border-neutral-100 bg-white shadow-sm">
                <div className="border-b border-neutral-100 px-6 py-5">
                  <h2 className="font-poppins text-lg font-black text-neutral-900">Order Summary</h2>
                  <p className="mt-0.5 text-xs font-medium text-neutral-400">Review final costs before proceeding</p>
                </div>

                <div className="space-y-4 px-6 py-5">
                  <div className="flex items-center justify-between">
                    <span className="font-poppins text-xs font-medium text-neutral-500">Subtotal</span>
                    <span className="font-poppins text-xs font-bold text-neutral-900">
                      Rs. {Number(subtotal).toLocaleString("en-PK")}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-poppins text-xs font-medium text-neutral-500">Delivery Fee</span>
                    <span className="font-poppins text-xs font-bold text-neutral-900">
                      Rs. {Number(deliveryFee).toLocaleString("en-PK")}
                    </span>
                  </div>

                  <div className="my-2 h-px bg-neutral-100" />

                  <div className="flex items-end justify-between">
                    <div>
                      <span className="font-poppins text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                        Grand Total
                      </span>
                      <p className="mt-0.5 font-poppins text-2xl font-black text-[#ed1c24]">
                        Rs. {Number(grandTotal).toLocaleString("en-PK")}
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 font-poppins text-[10px] font-bold text-emerald-600">
                      Inclusive of Taxes
                    </span>
                  </div>
                </div>

                {/* Checkout Actions */}
                <div className="border-t border-neutral-100 bg-neutral-50/50 p-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => navigate("/checkout")}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ed1c24] py-4 font-poppins text-xs font-bold text-white shadow-lg shadow-red-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c91017] hover:shadow-xl hover:shadow-red-500/30 active:translate-y-0"
                  >
                    Proceed to Checkout
                    <ChevronRight size={16} />
                  </button>

                  <Link
                    to="/menu"
                    className="flex w-full items-center justify-center rounded-2xl border border-neutral-200 bg-white py-3.5 font-poppins text-xs font-bold text-neutral-700 transition-all hover:border-[#ed1c24] hover:text-[#ed1c24]"
                  >
                    Continue Shopping
                  </Link>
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