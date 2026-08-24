import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Clock3,
  CreditCard,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingBag,
  User,
  WalletCards,
} from "lucide-react";

import Container from "../../components/common/Container";
import { useCart } from "../../context/CartContext";

const Checkout = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    subtotal,
    deliveryFee,
    grandTotal,
    clearCart,
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "Karachi",
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // =========================================================
  // FORM CHANGE
  // =========================================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // =========================================================
  // VALIDATION
  // =========================================================

  const validateForm = () => {
    const newErrors = {};

    // Name
    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Enter your full name";
    }

    // Phone
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (
      !/^(03\d{9}|\+92\d{10})$/.test(
        formData.phone.replace(/[\s-]/g, "")
      )
    ) {
      newErrors.phone =
        "Enter a valid Pakistani phone number";
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      newErrors.email = "Enter a valid email address";
    }

    // Address
    if (!formData.address.trim()) {
      newErrors.address =
        "Delivery address is required";
    } else if (formData.address.trim().length < 10) {
      newErrors.address =
        "Please enter a complete delivery address";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // =========================================================
  // PLACE ORDER
  // =========================================================

  const handlePlaceOrder = (event) => {
    event.preventDefault();

    // Don't place empty order
    if (!cartItems.length) {
      navigate("/cart");
      return;
    }

    // Validate form
    if (!validateForm()) {
      return;
    }

    try {
      setIsPlacingOrder(true);

      // =====================================================
      // CREATE ORDER OBJECT
      // =====================================================

      const order = {
        id: `LD-${Date.now()}`,

        customer: {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          address: formData.address.trim(),
          city: formData.city,
          notes: formData.notes.trim(),
        },

        items: cartItems.map((item) => ({
          ...item,
          quantity: Number(item.quantity),
        })),

        paymentMethod,

        subtotal: Number(subtotal),
        deliveryFee: Number(deliveryFee),
        grandTotal: Number(grandTotal),

        status: "Pending",

        createdAt: new Date().toISOString(),
      };

      // =====================================================
      // GET EXISTING ORDERS
      // =====================================================

      const existingOrders = JSON.parse(
        localStorage.getItem("restaurant_orders") ||
          "[]"
      );

      // =====================================================
      // ADD NEW ORDER
      // =====================================================

      const updatedOrders = [
        order,
        ...existingOrders,
      ];

      // =====================================================
      // SAVE ORDERS
      // =====================================================

      localStorage.setItem(
        "restaurant_orders",
        JSON.stringify(updatedOrders)
      );

      // =====================================================
      // SAVE LAST ORDER
      // =====================================================

      localStorage.setItem(
        "restaurant_last_order",
        JSON.stringify(order)
      );

      // =====================================================
      // CLEAR CART
      // =====================================================

      clearCart();

      // =====================================================
      // REDIRECT TO SUCCESS PAGE
      // =====================================================

      navigate("/order-success", {
        state: {
          order,
        },
      });
    } catch (error) {
      console.error("Order placement error:", error);

      setIsPlacingOrder(false);

      alert(
        "Something went wrong while placing your order. Please try again."
      );
    }
  };

  // =========================================================
  // EMPTY CART
  // =========================================================

  if (!cartItems.length) {
    return (
      <main className="min-h-screen bg-[#fffaf7]">
        <Container>
          <div className="flex min-h-[70vh] items-center justify-center py-16">
            <div className="w-full max-w-md rounded-[28px] border border-gray-100 bg-white p-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.06)] sm:p-10">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#fff1f1] text-[#ed1c24]">
                <ShoppingBag size={32} />
              </div>

              <h1 className="mt-6 font-poppins text-2xl font-black text-[#171717]">
                Your Cart is Empty
              </h1>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Add some delicious items to your cart
                before proceeding to checkout.
              </p>

              <Link
                to="/menu"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#ed1c24] px-6 py-3 font-poppins text-sm font-extrabold text-white shadow-[0_10px_25px_rgba(237,28,36,0.2)] transition hover:bg-[#c91017]"
              >
                <ArrowLeft size={17} />
                Explore Menu
              </Link>
            </div>
          </div>
        </Container>
      </main>
    );
  }

  // =========================================================
  // INPUT CLASS
  // =========================================================

  const inputClass = (field) => `
    mt-2
    h-12
    w-full
    rounded-xl
    border
    bg-gray-50
    px-4
    font-poppins
    text-sm
    font-medium
    text-[#171717]
    outline-none
    transition
    placeholder:text-gray-400
    focus:bg-white
    focus:ring-4
    ${
      errors[field]
        ? "border-red-300 focus:border-red-400 focus:ring-red-50"
        : "border-gray-200 focus:border-[#ed1c24] focus:ring-[#ed1c24]/10"
    }
  `;

  // =========================================================
  // UI
  // =========================================================

  return (
    <main className="min-h-screen bg-[#fffaf7]">
      {/* =====================================================
          HEADER
      ====================================================== */}

      <section className="border-b border-gray-100 bg-white">
        <Container>
          <div className="flex min-h-[72px] items-center justify-between gap-4">
            <div>
              <Link
                to="/cart"
                className="mb-1 flex items-center gap-1.5 font-poppins text-xs font-semibold text-gray-400 transition hover:text-[#ed1c24]"
              >
                <ArrowLeft size={14} />
                Back to Cart
              </Link>

              <h1 className="font-poppins text-xl font-black text-[#171717] sm:text-2xl">
                Checkout
              </h1>
            </div>

            <div className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 sm:flex">
              <ShieldCheck
                size={15}
                className="text-emerald-600"
              />

              <span className="font-poppins text-[10px] font-bold text-emerald-700">
                Secure Checkout
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          CHECKOUT
      ====================================================== */}

      <section className="py-7 sm:py-10 lg:py-12">
        <Container>
          <form onSubmit={handlePlaceOrder}>
            <div className="grid gap-6 lg:grid-cols-[1fr_390px] xl:grid-cols-[1fr_410px]">
              {/* =================================================
                  LEFT SIDE
              ================================================= */}

              <div className="space-y-5">
                {/* =================================================
                    CUSTOMER INFORMATION
                ================================================= */}

                <div className="rounded-[24px] border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)] sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                      <User size={18} />
                    </div>

                    <div>
                      <h2 className="font-poppins text-base font-black text-[#171717]">
                        Customer Information
                      </h2>

                      <p className="mt-0.5 text-[10px] text-gray-400">
                        Enter your contact details
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {/* NAME */}

                    <div>
                      <label className="font-poppins text-xs font-bold text-gray-700">
                        Full Name
                        <span className="text-[#ed1c24]">
                          {" "}
                          *
                        </span>
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Muhammad Muzammil"
                        className={inputClass("name")}
                      />

                      {errors.name && (
                        <p className="mt-1.5 text-[10px] font-semibold text-red-500">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* PHONE */}

                    <div>
                      <label className="font-poppins text-xs font-bold text-gray-700">
                        Phone Number
                        <span className="text-[#ed1c24]">
                          {" "}
                          *
                        </span>
                      </label>

                      <div className="relative">
                        <Phone
                          size={15}
                          className="absolute left-4 top-[26px] -translate-y-1/2 text-gray-400"
                        />

                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="03XX XXXXXXX"
                          className={`${inputClass(
                            "phone"
                          )} pl-11`}
                        />
                      </div>

                      {errors.phone && (
                        <p className="mt-1.5 text-[10px] font-semibold text-red-500">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* EMAIL */}

                    <div className="sm:col-span-2">
                      <label className="font-poppins text-xs font-bold text-gray-700">
                        Email Address
                        <span className="text-[#ed1c24]">
                          {" "}
                          *
                        </span>
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={inputClass("email")}
                      />

                      {errors.email && (
                        <p className="mt-1.5 text-[10px] font-semibold text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* =================================================
                    DELIVERY ADDRESS
                ================================================= */}

                <div className="rounded-[24px] border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)] sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                      <MapPin size={18} />
                    </div>

                    <div>
                      <h2 className="font-poppins text-base font-black text-[#171717]">
                        Delivery Address
                      </h2>

                      <p className="mt-0.5 text-[10px] text-gray-400">
                        Where should we deliver your
                        order?
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4">
                    {/* ADDRESS */}

                    <div>
                      <label className="font-poppins text-xs font-bold text-gray-700">
                        Complete Address
                        <span className="text-[#ed1c24]">
                          {" "}
                          *
                        </span>
                      </label>

                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        rows={3}
                        placeholder="House / Flat number, street, area..."
                        className={`
                          mt-2
                          w-full
                          resize-none
                          rounded-xl
                          border
                          bg-gray-50
                          px-4
                          py-3.5
                          font-poppins
                          text-sm
                          font-medium
                          text-[#171717]
                          outline-none
                          transition
                          placeholder:text-gray-400
                          focus:bg-white
                          focus:ring-4
                          ${
                            errors.address
                              ? "border-red-300 focus:border-red-400 focus:ring-red-50"
                              : "border-gray-200 focus:border-[#ed1c24] focus:ring-[#ed1c24]/10"
                          }
                        `}
                      />

                      {errors.address && (
                        <p className="mt-1.5 text-[10px] font-semibold text-red-500">
                          {errors.address}
                        </p>
                      )}
                    </div>

                    {/* CITY */}

                    <div>
                      <label className="font-poppins text-xs font-bold text-gray-700">
                        City
                      </label>

                      <select
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="
                          mt-2
                          h-12
                          w-full
                          rounded-xl
                          border
                          border-gray-200
                          bg-gray-50
                          px-4
                          font-poppins
                          text-sm
                          font-semibold
                          text-[#171717]
                          outline-none
                          transition
                          focus:border-[#ed1c24]
                          focus:bg-white
                          focus:ring-4
                          focus:ring-[#ed1c24]/10
                        "
                      >
                        <option value="Karachi">
                          Karachi
                        </option>

                        <option value="Lahore">
                          Lahore
                        </option>

                        <option value="Islamabad">
                          Islamabad
                        </option>

                        <option value="Rawalpindi">
                          Rawalpindi
                        </option>
                      </select>
                    </div>

                    {/* NOTES */}

                    <div>
                      <label className="font-poppins text-xs font-bold text-gray-700">
                        Order Notes{" "}
                        <span className="font-normal text-gray-400">
                          (Optional)
                        </span>
                      </label>

                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Any special instructions?"
                        className="
                          mt-2
                          w-full
                          resize-none
                          rounded-xl
                          border
                          border-gray-200
                          bg-gray-50
                          px-4
                          py-3.5
                          font-poppins
                          text-sm
                          font-medium
                          text-[#171717]
                          outline-none
                          transition
                          placeholder:text-gray-400
                          focus:border-[#ed1c24]
                          focus:bg-white
                          focus:ring-4
                          focus:ring-[#ed1c24]/10
                        "
                      />
                    </div>
                  </div>
                </div>

                {/* =================================================
                    PAYMENT
                ================================================= */}

                <div className="rounded-[24px] border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)] sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                      <WalletCards size={18} />
                    </div>

                    <div>
                      <h2 className="font-poppins text-base font-black text-[#171717]">
                        Payment Method
                      </h2>

                      <p className="mt-0.5 text-[10px] text-gray-400">
                        Choose how you'd like to pay
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3">
                    {/* COD */}

                    <button
                      type="button"
                      onClick={() =>
                        setPaymentMethod("cod")
                      }
                      className={`
                        flex
                        items-center
                        gap-4
                        rounded-2xl
                        border
                        p-4
                        text-left
                        transition
                        ${
                          paymentMethod === "cod"
                            ? "border-[#ed1c24] bg-[#fff8f8]"
                            : "border-gray-200 bg-white hover:border-gray-300"
                        }
                      `}
                    >
                      <div
                        className={`
                          flex
                          h-11
                          w-11
                          shrink-0
                          items-center
                          justify-center
                          rounded-xl
                          ${
                            paymentMethod === "cod"
                              ? "bg-[#ed1c24] text-white"
                              : "bg-gray-100 text-gray-500"
                          }
                        `}
                      >
                        <CreditCard size={19} />
                      </div>

                      <div className="flex-1">
                        <p className="font-poppins text-xs font-black text-[#171717]">
                          Cash on Delivery
                        </p>

                        <p className="mt-1 text-[10px] text-gray-400">
                          Pay when your order arrives
                        </p>
                      </div>

                      <div
                        className={`
                          flex
                          h-5
                          w-5
                          items-center
                          justify-center
                          rounded-full
                          border
                          ${
                            paymentMethod === "cod"
                              ? "border-[#ed1c24] bg-[#ed1c24]"
                              : "border-gray-300"
                          }
                        `}
                      >
                        {paymentMethod === "cod" && (
                          <Check
                            size={12}
                            className="text-white"
                          />
                        )}
                      </div>
                    </button>

                    {/* ONLINE */}

                    <button
                      type="button"
                      onClick={() =>
                        setPaymentMethod("online")
                      }
                      className={`
                        flex
                        items-center
                        gap-4
                        rounded-2xl
                        border
                        p-4
                        text-left
                        transition
                        ${
                          paymentMethod === "online"
                            ? "border-[#ed1c24] bg-[#fff8f8]"
                            : "border-gray-200 bg-white hover:border-gray-300"
                        }
                      `}
                    >
                      <div
                        className={`
                          flex
                          h-11
                          w-11
                          shrink-0
                          items-center
                          justify-center
                          rounded-xl
                          ${
                            paymentMethod === "online"
                              ? "bg-[#ed1c24] text-white"
                              : "bg-gray-100 text-gray-500"
                          }
                        `}
                      >
                        <WalletCards size={19} />
                      </div>

                      <div className="flex-1">
                        <p className="font-poppins text-xs font-black text-[#171717]">
                          Online Payment
                        </p>

                        <p className="mt-1 text-[10px] text-gray-400">
                          Pay securely online
                        </p>
                      </div>

                      <div
                        className={`
                          flex
                          h-5
                          w-5
                          items-center
                          justify-center
                          rounded-full
                          border
                          ${
                            paymentMethod === "online"
                              ? "border-[#ed1c24] bg-[#ed1c24]"
                              : "border-gray-300"
                          }
                        `}
                      >
                        {paymentMethod === "online" && (
                          <Check
                            size={12}
                            className="text-white"
                          />
                        )}
                      </div>
                    </button>
                  </div>

                  {paymentMethod === "online" && (
                    <div className="mt-3 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3">
                      <p className="font-poppins text-[10px] font-semibold text-amber-700">
                        Online payment gateway will be
                        connected when the backend/payment
                        integration is added.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* =================================================
                  RIGHT SIDE
              ================================================= */}

              <div className="lg:sticky lg:top-24 lg:self-start">
                <div className="overflow-hidden rounded-[24px] border border-gray-100 bg-white shadow-[0_15px_45px_rgba(0,0,0,0.06)]">
                  {/* HEADER */}

                  <div className="border-b border-gray-100 px-5 py-5 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="font-poppins text-base font-black text-[#171717]">
                          Order Summary
                        </h2>

                        <p className="mt-1 text-[10px] text-gray-400">
                          {cartItems.length}{" "}
                          {cartItems.length === 1
                            ? "item"
                            : "items"}{" "}
                          in your order
                        </p>
                      </div>

                      <ShoppingBag
                        size={19}
                        className="text-[#ed1c24]"
                      />
                    </div>
                  </div>

                  {/* ITEMS */}

                  <div className="max-h-[330px] overflow-y-auto px-5 py-4 sm:px-6">
                    <div className="space-y-4">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-3"
                        >
                          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#fff5f5]">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-full w-full object-contain p-1.5"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-2 font-poppins text-xs font-bold leading-5 text-[#171717]">
                              {item.name}
                            </p>

                            <div className="mt-1 flex items-center justify-between gap-2">
                              <span className="text-[10px] font-semibold text-gray-400">
                                Qty: {item.quantity}
                              </span>

                              <span className="font-poppins text-xs font-black text-[#ed1c24]">
                                Rs.{" "}
                                {(
                                  Number(item.price) *
                                  Number(item.quantity)
                                ).toLocaleString("en-PK")}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* PRICE */}

                  <div className="border-t border-gray-100 px-5 py-5 sm:px-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-gray-500">
                          Subtotal
                        </span>

                        <span className="font-poppins text-xs font-bold text-gray-800">
                          Rs.{" "}
                          {Number(subtotal).toLocaleString(
                            "en-PK"
                          )}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-gray-500">
                          Delivery Fee
                        </span>

                        <span className="font-poppins text-xs font-bold text-gray-800">
                          Rs.{" "}
                          {Number(
                            deliveryFee
                          ).toLocaleString("en-PK")}
                        </span>
                      </div>

                      <div className="my-4 h-px bg-gray-100" />

                      <div className="flex items-center justify-between">
                        <span className="font-poppins text-sm font-black text-[#171717]">
                          Total
                        </span>

                        <span className="font-poppins text-xl font-black text-[#ed1c24]">
                          Rs.{" "}
                          {Number(
                            grandTotal
                          ).toLocaleString("en-PK")}
                        </span>
                      </div>
                    </div>

                    {/* PLACE ORDER */}

                    <button
                      type="submit"
                      disabled={isPlacingOrder}
                      className="
                        mt-5
                        flex
                        h-13
                        w-full
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        bg-[#ed1c24]
                        px-5
                        font-poppins
                        text-xs
                        font-black
                        text-white
                        shadow-[0_10px_25px_rgba(237,28,36,0.22)]
                        transition-all
                        hover:-translate-y-0.5
                        hover:bg-[#c91017]
                        hover:shadow-[0_14px_30px_rgba(237,28,36,0.28)]
                        active:translate-y-0
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                      "
                    >
                      {isPlacingOrder ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                          Placing Order...
                        </>
                      ) : (
                        <>
                          <Check size={17} />
                          Place Order
                        </>
                      )}
                    </button>

                    {/* SECURITY */}

                    <div className="mt-4 flex items-center justify-center gap-2">
                      <ShieldCheck
                        size={14}
                        className="text-emerald-600"
                      />

                      <span className="text-center text-[9px] font-medium text-gray-400">
                        Your information is safe and secure
                      </span>
                    </div>
                  </div>
                </div>

                {/* =================================================
                    DELIVERY ESTIMATE
                ================================================= */}

                <div className="mt-4 rounded-2xl border border-gray-100 bg-white p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff7df] text-[#c99500]">
                      <Clock3 size={16} />
                    </div>

                    <div>
                      <p className="font-poppins text-[10px] font-black text-gray-900">
                        Estimated Delivery
                      </p>

                      <p className="mt-0.5 text-[9px] text-gray-400">
                        Your order should arrive in 25–35
                        minutes
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </Container>
      </section>
    </main>
  );
};

export default Checkout;