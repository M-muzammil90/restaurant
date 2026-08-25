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
  ChevronRight,
  Truck,
  FileText,
  Mail,
  Loader2,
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

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Enter your full name";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (
      !/^(03\d{9}|\+92\d{10})$/.test(
        formData.phone.replace(/[\s-]/g, "")
      )
    ) {
      newErrors.phone = "Enter a valid Pakistani phone number (e.g. 03001234567)";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Delivery address is required";
    } else if (formData.address.trim().length < 10) {
      newErrors.address = "Please enter complete street & area address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // =========================================================
  // PLACE ORDER
  // =========================================================
  const handlePlaceOrder = (event) => {
    event.preventDefault();

    if (!cartItems.length) {
      navigate("/cart");
      return;
    }

    if (!validateForm()) {
      return;
    }

    try {
      setIsPlacingOrder(true);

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

      const existingOrders = JSON.parse(
        localStorage.getItem("restaurant_orders") || "[]"
      );

      const updatedOrders = [order, ...existingOrders];

      localStorage.setItem(
        "restaurant_orders",
        JSON.stringify(updatedOrders)
      );

      localStorage.setItem(
        "restaurant_last_order",
        JSON.stringify(order)
      );

      clearCart();

      navigate("/order-success", {
        state: { order },
      });
    } catch (error) {
      console.error("Order placement error:", error);
      setIsPlacingOrder(false);
      alert("Something went wrong while placing your order. Please try again.");
    }
  };

  // =========================================================
  // EMPTY CART
  // =========================================================
  if (!cartItems.length) {
    return (
      <main className="min-h-screen bg-[#fafaf9] py-16">
        <Container>
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-xl shadow-gray-100/50 sm:p-10">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-red-50 text-[#ed1c24]">
                <ShoppingBag size={36} />
              </div>

              <h1 className="mt-6 font-poppins text-2xl font-bold text-gray-900">
                Your Cart is Empty
              </h1>

              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Add some delicious items to your cart before proceeding to checkout.
              </p>

              <Link
                to="/menu"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[#ed1c24] px-6 py-3.5 font-poppins text-sm font-bold text-white shadow-lg shadow-red-500/25 transition-all hover:bg-[#c91017] hover:shadow-red-500/35 active:scale-[0.98]"
              >
                <ArrowLeft size={18} />
                Explore Menu
              </Link>
            </div>
          </div>
        </Container>
      </main>
    );
  }

  // Helper Class for Input Fields
  const getInputClass = (field) => `
    w-full
    rounded-xl
    border
    bg-gray-50/60
    py-3
    px-4
    font-poppins
    text-sm
    font-medium
    text-gray-900
    outline-none
    transition-all
    duration-200
    placeholder:text-gray-400
    focus:bg-white
    focus:ring-4
    ${
      errors[field]
        ? "border-red-300 focus:border-red-500 focus:ring-red-500/10"
        : "border-gray-200 focus:border-[#ed1c24] focus:ring-[#ed1c24]/10 hover:border-gray-300"
    }
  `;

  return (
    <main className="min-h-screen bg-[#fafaf9] pb-16 mt-10">
      {/* Top Header Section */}
      <section className="sticky top-0 z-20 border-b border-gray-100 bg-white/80 backdrop-blur-md">
        <Container>
          <div className="flex min-h-[72px] items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link
                to="/cart"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition-colors hover:border-gray-300 hover:text-[#ed1c24]"
              >
                <ArrowLeft size={18} />
              </Link>
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                  <Link to="/cart" className="hover:text-gray-600">Cart</Link>
                  <ChevronRight size={12} />
                  <span className="text-[#ed1c24]">Checkout</span>
                </div>
                <h1 className="font-poppins text-xl font-black tracking-tight text-gray-900 sm:text-2xl">
                  Order Checkout
                </h1>
              </div>
            </div>

            <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50/80 px-3.5 py-1.5 sm:flex">
              <ShieldCheck size={16} className="text-emerald-600" />
              <span className="font-poppins text-xs font-bold text-emerald-800">
                256-Bit SSL Encrypted
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="pt-8">
        <Container>
          <form onSubmit={handlePlaceOrder}>
            <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
              
              {/* Left Column: Form Sections */}
              <div className="space-y-6">

                {/* 1. Customer Info */}
                <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-7">
                  <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#ed1c24]">
                      <User size={20} />
                    </div>
                    <div>
                      <h2 className="font-poppins text-base font-bold text-gray-900">
                        Contact Details
                      </h2>
                      <p className="text-xs text-gray-400">
                        Where should we send your receipt and updates?
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label className="mb-1.5 block font-poppins text-xs font-bold text-gray-700">
                        Full Name <span className="text-[#ed1c24]">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Muhammad Muzammil"
                        className={getInputClass("name")}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-red-500">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="mb-1.5 block font-poppins text-xs font-bold text-gray-700">
                        Phone Number <span className="text-[#ed1c24]">*</span>
                      </label>
                      <div className="relative">
                        <Phone
                          size={16}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="0300 1234567"
                          className={`${getInputClass("phone")} pl-10`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-500">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block font-poppins text-xs font-bold text-gray-700">
                        Email Address <span className="text-[#ed1c24]">*</span>
                      </label>
                      <div className="relative">
                        <Mail
                          size={16}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="muzammil@example.com"
                          className={`${getInputClass("email")} pl-10`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* 2. Delivery Address */}
                <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-7">
                  <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#ed1c24]">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h2 className="font-poppins text-base font-bold text-gray-900">
                        Delivery Address
                      </h2>
                      <p className="text-xs text-gray-400">
                        Provide accurate address for fast delivery
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-5">
                    {/* City Dropdown */}
                    <div>
                      <label className="mb-1.5 block font-poppins text-xs font-bold text-gray-700">
                        City
                      </label>
                      <select
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-gray-200 bg-gray-50/60 px-4 py-3 font-poppins text-sm font-semibold text-gray-900 outline-none transition hover:border-gray-300 focus:border-[#ed1c24] focus:bg-white focus:ring-4 focus:ring-[#ed1c24]/10"
                      >
                        <option value="Karachi">Karachi</option>
                        <option value="Lahore">Lahore</option>
                        <option value="Islamabad">Islamabad</option>
                        <option value="Rawalpindi">Rawalpindi</option>
                      </select>
                    </div>

                    {/* Full Address */}
                    <div>
                      <label className="mb-1.5 block font-poppins text-xs font-bold text-gray-700">
                        Complete Address <span className="text-[#ed1c24]">*</span>
                      </label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        rows={3}
                        placeholder="House / Flat No, Street, Block, Nearby Landmark..."
                        className={`w-full resize-none rounded-xl border bg-gray-50/60 p-4 font-poppins text-sm font-medium text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:bg-white focus:ring-4 ${
                          errors.address
                            ? "border-red-300 focus:border-red-500 focus:ring-red-500/10"
                            : "border-gray-200 focus:border-[#ed1c24] focus:ring-[#ed1c24]/10 hover:border-gray-300"
                        }`}
                      />
                      {errors.address && (
                        <p className="mt-1 text-xs font-medium text-red-500">
                          {errors.address}
                        </p>
                      )}
                    </div>

                    {/* Special Instructions */}
                    <div>
                      <label className="mb-1.5 flex items-center justify-between font-poppins text-xs font-bold text-gray-700">
                        <span>Order Notes</span>
                        <span className="font-normal text-gray-400">Optional</span>
                      </label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows={2}
                        placeholder="e.g. Ring the bell, keep food extra hot..."
                        className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50/60 p-4 font-poppins text-sm font-medium text-gray-900 outline-none transition hover:border-gray-300 focus:border-[#ed1c24] focus:bg-white focus:ring-4 focus:ring-[#ed1c24]/10"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Payment Method */}
                <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-7">
                  <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#ed1c24]">
                      <WalletCards size={20} />
                    </div>
                    <div>
                      <h2 className="font-poppins text-base font-bold text-gray-900">
                        Payment Selection
                      </h2>
                      <p className="text-xs text-gray-400">
                        Select how you prefer to pay
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {/* COD Option */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("cod")}
                      className={`relative flex items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                        paymentMethod === "cod"
                          ? "border-[#ed1c24] bg-red-50/30 ring-2 ring-[#ed1c24]/20"
                          : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/50"
                      }`}
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          paymentMethod === "cod"
                            ? "bg-[#ed1c24] text-white"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        <CreditCard size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="font-poppins text-sm font-bold text-gray-900">
                          Cash on Delivery
                        </p>
                        <p className="text-xs text-gray-500">
                          Pay cash upon receiving
                        </p>
                      </div>
                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded-full border transition-all ${
                          paymentMethod === "cod"
                            ? "border-[#ed1c24] bg-[#ed1c24] text-white"
                            : "border-gray-300"
                        }`}
                      >
                        {paymentMethod === "cod" && <Check size={12} strokeWidth={3} />}
                      </div>
                    </button>

                    {/* Online Payment Option */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("online")}
                      className={`relative flex items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                        paymentMethod === "online"
                          ? "border-[#ed1c24] bg-red-50/30 ring-2 ring-[#ed1c24]/20"
                          : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/50"
                      }`}
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          paymentMethod === "online"
                            ? "bg-[#ed1c24] text-white"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        <WalletCards size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="font-poppins text-sm font-bold text-gray-900">
                          Online Payment
                        </p>
                        <p className="text-xs text-gray-500">
                          Cards / EasyPaisa / JazzCash
                        </p>
                      </div>
                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded-full border transition-all ${
                          paymentMethod === "online"
                            ? "border-[#ed1c24] bg-[#ed1c24] text-white"
                            : "border-gray-300"
                        }`}
                      >
                        {paymentMethod === "online" && <Check size={12} strokeWidth={3} />}
                      </div>
                    </button>
                  </div>

                  {paymentMethod === "online" && (
                    <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-200/60 bg-amber-50/60 p-4">
                      <Clock3 size={18} className="mt-0.5 shrink-0 text-amber-600" />
                      <p className="font-poppins text-xs font-medium text-amber-800">
                        Online payment gateway will be enabled during payment processing integration.
                      </p>
                    </div>
                  )}
                </div>

              </div>

              {/* Right Column: Order Summary Sidebar */}
              <div className="lg:sticky lg:top-24 lg:self-start">
                <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-100/50 sm:p-7">
                  <h3 className="border-b border-gray-100 pb-4 font-poppins text-lg font-bold text-gray-900">
                    Order Summary
                  </h3>

                  {/* Items List */}
                  <div className="my-5 max-h-60 space-y-3.5 overflow-y-auto pr-1">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-gray-100 border border-gray-100">
                          <img
                            src={item.image || "/placeholder.jpg"}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gray-900 text-[10px] font-bold text-white">
                            {item.quantity}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="truncate font-poppins text-xs font-bold text-gray-900">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-gray-400">
                            Rs. {item.price} × {item.quantity}
                          </p>
                        </div>
                        <p className="font-poppins text-xs font-bold text-gray-900">
                          Rs. {item.price * item.quantity}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Cost Breakdown */}
                  <div className="space-y-3 border-t border-b border-gray-100 py-4 font-poppins text-xs">
                    <div className="flex justify-between text-gray-500">
                      <span>Subtotal</span>
                      <span className="font-semibold text-gray-900">
                        Rs. {subtotal}
                      </span>
                    </div>

                    <div className="flex justify-between text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <Truck size={14} className="text-gray-400" />
                        Delivery Fee
                      </span>
                      <span className="font-semibold text-emerald-600">
                        {deliveryFee === 0 ? "FREE" : `Rs. ${deliveryFee}`}
                      </span>
                    </div>

                    <div className="flex justify-between pt-2 text-sm font-black text-gray-900">
                      <span>Grand Total</span>
                      <span className="text-base text-[#ed1c24]">
                        Rs. {grandTotal}
                      </span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isPlacingOrder}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#ed1c24] py-4 font-poppins text-sm font-bold text-white shadow-lg shadow-red-500/25 transition-all hover:bg-[#c91017] hover:shadow-red-500/35 active:scale-[0.98] disabled:opacity-70"
                  >
                    {isPlacingOrder ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Placing Order...
                      </>
                    ) : (
                      <>
                        Confirm & Place Order
                        <ChevronRight size={18} />
                      </>
                    )}
                  </button>

                  {/* Micro Guarantee */}
                  <div className="mt-4 flex items-center justify-center gap-2 text-center text-[11px] text-gray-400">
                    <ShieldCheck size={14} className="text-emerald-600" />
                    <span>Guaranteed safe checkout & fast delivery</span>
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