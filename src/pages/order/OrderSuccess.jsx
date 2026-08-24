// ─── OrderSuccess.jsx ────────────────────────────────────────────────────────

import { useEffect } from "react";
import { Link, useLocation, Navigate } from "react-router-dom";
import {
  Check,
  Clock3,
  Copy,
  MapPin,
  Phone,
  ShoppingBag,
  ArrowRight,
  ReceiptText,
  ShieldCheck,
  Truck,
  Utensils,
} from "lucide-react";

import Container from "../../components/common/Container";

const OrderSuccess = () => {
  const location = useLocation();

  // =========================================================
  // ORDER DATA
  // =========================================================

  const order = location.state?.order;

  // =========================================================
  // PROTECT PAGE
  // =========================================================

  if (!order) {
    return <Navigate to="/menu" replace />;
  }

  // =========================================================
  // COPY ORDER ID
  // =========================================================

  const handleCopyOrderId = async () => {
    try {
      await navigator.clipboard.writeText(order.id);
    } catch (error) {
      console.error("Unable to copy order ID:", error);
    }
  };

  // =========================================================
  // FORMAT DATE
  // =========================================================

  const formattedDate = new Date(order.createdAt).toLocaleDateString(
    "en-PK",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  const formattedTime = new Date(order.createdAt).toLocaleTimeString(
    "en-PK",
    {
      hour: "2-digit",
      minute: "2-digit",
    }
  );

  // =========================================================
  // SCROLL TO TOP
  // =========================================================

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  // =========================================================
  // PAYMENT LABEL
  // =========================================================

  const paymentLabel =
    order.paymentMethod === "online"
      ? "Online Payment"
      : "Cash on Delivery";

  return (
    <main className="min-h-screen bg-[#fffaf7] mt-20">
      {/* =====================================================
          HERO / SUCCESS HEADER
      ====================================================== */}

      <section className="relative overflow-hidden border-b border-gray-100 bg-white">
        {/* Decorative Background */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#ed1c24]/5 blur-3xl" />

        <div className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-[#c8922a]/10 blur-3xl" />

        <Container>
          <div className="relative flex flex-col items-center py-12 text-center sm:py-16 lg:py-20">
            {/* Success Icon */}

            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-emerald-400/20 blur-2xl" />

              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-8 border-emerald-50 bg-emerald-500 text-white shadow-[0_15px_40px_rgba(16,185,129,0.22)] sm:h-28 sm:w-28">
                <Check
                  size={48}
                  strokeWidth={3}
                  className="sm:h-14 sm:w-14"
                />
              </div>
            </div>

            {/* Heading */}

            <div className="mt-7">
              <div className="mb-2 flex items-center justify-center gap-2">
                <Utensils
                  size={15}
                  className="text-[#c8922a]"
                />

                <span className="font-poppins text-[10px] font-bold uppercase tracking-[0.2em] text-[#c8922a]">
                  Lahori Darbar
                </span>

                <Utensils
                  size={15}
                  className="text-[#c8922a]"
                />
              </div>

              <h1 className="font-poppins text-3xl font-black tracking-tight text-[#171717] sm:text-4xl lg:text-5xl">
                Order Confirmed!
              </h1>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
                Thank you for ordering from Lahori Darbar.
                Your delicious meal is being prepared and will
                be on its way shortly.
              </p>
            </div>

            {/* Order ID */}

            <div className="mt-7 flex flex-col items-center gap-2 sm:flex-row">
              <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5">
                <ReceiptText
                  size={15}
                  className="text-[#ed1c24]"
                />

                <span className="font-poppins text-[11px] font-semibold text-gray-500">
                  Order ID:
                </span>

                <span className="font-poppins text-[11px] font-black text-[#171717]">
                  {order.id}
                </span>

                <button
                  type="button"
                  onClick={handleCopyOrderId}
                  className="ml-1 flex h-6 w-6 items-center justify-center rounded-full text-gray-400 transition hover:bg-white hover:text-[#ed1c24]"
                  aria-label="Copy order ID"
                  title="Copy order ID"
                >
                  <Copy size={12} />
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <section className="py-8 sm:py-10 lg:py-14">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1fr_390px] xl:grid-cols-[1fr_420px]">
            {/* =================================================
                LEFT COLUMN
            ================================================= */}

            <div className="space-y-5">
              {/* Order Status */}

              <div className="rounded-[24px] border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)] sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="font-poppins text-base font-black text-[#171717]">
                      Order Status
                    </h2>

                    <p className="mt-1 text-[10px] text-gray-400">
                      We&apos;ll keep you updated about your order.
                    </p>
                  </div>

                  <span className="rounded-full bg-amber-50 px-3 py-1.5 font-poppins text-[9px] font-bold text-amber-700">
                    {order.status || "Pending"}
                  </span>
                </div>

                {/* Progress */}

                <div className="mt-8">
                  <div className="relative">
                    {/* Line */}

                    <div className="absolute left-[25px] right-[25px] top-5 h-1 rounded-full bg-gray-100 sm:left-[12%] sm:right-[12%]" />

                    {/* Active Line */}

                    <div className="absolute left-[25px] top-5 h-1 w-[12%] rounded-full bg-emerald-500 sm:left-[12%] sm:w-[20%]" />

                    <div className="relative grid grid-cols-3 gap-3">
                      {/* Confirmed */}

                      <div className="flex flex-col items-center text-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md">
                          <Check size={17} strokeWidth={3} />
                        </div>

                        <p className="mt-3 font-poppins text-[10px] font-black text-[#171717]">
                          Confirmed
                        </p>

                        <p className="mt-1 text-[9px] text-gray-400">
                          Order received
                        </p>
                      </div>

                      {/* Preparing */}

                      <div className="flex flex-col items-center text-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                          <Utensils size={17} />
                        </div>

                        <p className="mt-3 font-poppins text-[10px] font-black text-[#171717]">
                          Preparing
                        </p>

                        <p className="mt-1 text-[9px] text-gray-400">
                          Kitchen is working
                        </p>
                      </div>

                      {/* Delivered */}

                      <div className="flex flex-col items-center text-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                          <Truck size={17} />
                        </div>

                        <p className="mt-3 font-poppins text-[10px] font-black text-gray-500">
                          Delivered
                        </p>

                        <p className="mt-1 text-[9px] text-gray-400">
                          Enjoy your meal
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* =================================================
                  ORDER ITEMS
              ================================================= */}

              <div className="overflow-hidden rounded-[24px] border border-gray-100 bg-white shadow-[0_10px_35px_rgba(0,0,0,0.04)]">
                {/* Header */}

                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5 sm:px-7">
                  <div>
                    <h2 className="font-poppins text-base font-black text-[#171717]">
                      Your Order
                    </h2>

                    <p className="mt-1 text-[10px] text-gray-400">
                      {order.items?.length || 0}{" "}
                      {order.items?.length === 1
                        ? "item"
                        : "items"}{" "}
                      ordered
                    </p>
                  </div>

                  <ShoppingBag
                    size={19}
                    className="text-[#ed1c24]"
                  />
                </div>

                {/* Items */}

                <div className="divide-y divide-gray-100">
                  {order.items?.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 px-5 py-5 sm:px-7"
                    >
                      {/* Image */}

                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#fff5f5] sm:h-20 sm:w-20">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain p-1.5"
                        />
                      </div>

                      {/* Details */}

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col justify-between gap-2 sm:flex-row">
                          <div>
                            <h3 className="line-clamp-2 font-poppins text-xs font-black leading-5 text-[#171717] sm:text-sm">
                              {item.name}
                            </h3>

                            {item.category && (
                              <p className="mt-1 text-[9px] font-medium text-gray-400">
                                {item.category}
                              </p>
                            )}
                          </div>

                          <p className="shrink-0 font-poppins text-sm font-black text-[#ed1c24]">
                            Rs.{" "}
                            {(
                              Number(item.price) *
                              Number(item.quantity)
                            ).toLocaleString("en-PK")}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <span className="rounded-lg bg-gray-50 px-2.5 py-1 font-poppins text-[9px] font-bold text-gray-500">
                            Qty: {item.quantity}
                          </span>

                          <span className="text-[9px] font-medium text-gray-400">
                            Rs.{" "}
                            {Number(item.price).toLocaleString(
                              "en-PK"
                            )}{" "}
                            each
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* =================================================
                  DELIVERY INFORMATION
              ================================================= */}

              <div className="rounded-[24px] border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)] sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                    <MapPin size={18} />
                  </div>

                  <div>
                    <h2 className="font-poppins text-base font-black text-[#171717]">
                      Delivery Details
                    </h2>

                    <p className="mt-0.5 text-[10px] text-gray-400">
                      Your order will be delivered here
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {/* Customer */}

                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      Customer
                    </p>

                    <p className="mt-2 font-poppins text-xs font-black text-[#171717]">
                      {order.customer?.name}
                    </p>

                    <div className="mt-1 flex items-center gap-1.5 text-[10px] text-gray-500">
                      <Phone size={11} />
                      {order.customer?.phone}
                    </div>
                  </div>

                  {/* Address */}

                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      Delivery Address
                    </p>

                    <p className="mt-2 font-poppins text-xs font-black text-[#171717]">
                      {order.customer?.city}
                    </p>

                    <p className="mt-1 line-clamp-2 text-[10px] leading-5 text-gray-500">
                      {order.customer?.address}
                    </p>
                  </div>
                </div>

                {/* Notes */}

                {order.customer?.notes && (
                  <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50 p-4">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-amber-600">
                      Order Notes
                    </p>

                    <p className="mt-2 text-xs leading-5 text-amber-800">
                      {order.customer.notes}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* =================================================
                RIGHT COLUMN
            ================================================= */}

            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="overflow-hidden rounded-[24px] border border-gray-100 bg-white shadow-[0_15px_45px_rgba(0,0,0,0.06)]">
                {/* Summary Header */}

                <div className="border-b border-gray-100 px-5 py-5 sm:px-6">
                  <h2 className="font-poppins text-base font-black text-[#171717]">
                    Order Summary
                  </h2>

                  <p className="mt-1 text-[10px] text-gray-400">
                    Thank you for choosing Lahori Darbar
                  </p>
                </div>

                {/* Date / Payment */}

                <div className="grid grid-cols-2 gap-3 px-5 py-5 sm:px-6">
                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-[9px] font-bold uppercase tracking-wide text-gray-400">
                      Order Date
                    </p>

                    <p className="mt-1.5 font-poppins text-[10px] font-bold text-[#171717]">
                      {formattedDate}
                    </p>

                    <p className="mt-0.5 text-[9px] text-gray-400">
                      {formattedTime}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-[9px] font-bold uppercase tracking-wide text-gray-400">
                      Payment
                    </p>

                    <p className="mt-1.5 font-poppins text-[10px] font-bold text-[#171717]">
                      {paymentLabel}
                    </p>

                    <p className="mt-0.5 text-[9px] text-emerald-600">
                      {order.paymentMethod === "online"
                        ? "Paid online"
                        : "Pay on delivery"}
                    </p>
                  </div>
                </div>

                {/* Price */}

                <div className="border-t border-gray-100 px-5 py-5 sm:px-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-gray-500">
                        Subtotal
                      </span>

                      <span className="font-poppins text-xs font-bold text-gray-800">
                        Rs.{" "}
                        {Number(order.subtotal).toLocaleString(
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
                        {Number(order.deliveryFee).toLocaleString(
                          "en-PK"
                        )}
                      </span>
                    </div>

                    <div className="my-4 h-px bg-gray-100" />

                    <div className="flex items-center justify-between">
                      <span className="font-poppins text-sm font-black text-[#171717]">
                        Total Paid
                      </span>

                      <span className="font-poppins text-xl font-black text-[#ed1c24]">
                        Rs.{" "}
                        {Number(order.grandTotal).toLocaleString(
                          "en-PK"
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Delivery Estimate */}

                <div className="border-t border-gray-100 px-5 py-5 sm:px-6">
                  <div className="rounded-2xl border border-[#f3dfae] bg-[#fffaf0] p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0c7] text-[#c8922a]">
                        <Clock3 size={18} />
                      </div>

                      <div>
                        <p className="font-poppins text-[10px] font-black text-gray-900">
                          Estimated Delivery
                        </p>

                        <p className="mt-1 text-[10px] leading-4 text-gray-500">
                          Your order should arrive within
                          <span className="font-bold text-gray-700">
                            {" "}
                            25–35 minutes
                          </span>
                          .
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Buttons */}

                <div className="space-y-2.5 border-t border-gray-100 p-5 sm:p-6">
                  <Link
                    to="/profile/orders"
                    className="
                      flex
                      h-12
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
                    "
                  >
                    <ReceiptText size={16} />
                    View My Orders
                    <ArrowRight size={15} />
                  </Link>

                  <Link
                    to="/menu"
                    className="
                      flex
                      h-12
                      w-full
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      border
                      border-gray-200
                      bg-white
                      px-5
                      font-poppins
                      text-xs
                      font-bold
                      text-gray-700
                      transition
                      hover:border-[#ed1c24]
                      hover:bg-[#fff8f8]
                      hover:text-[#ed1c24]
                    "
                  >
                    <ShoppingBag size={16} />
                    Continue Shopping
                  </Link>
                </div>

                {/* Security */}

                <div className="flex items-center justify-center gap-2 border-t border-gray-100 bg-gray-50 px-5 py-4">
                  <ShieldCheck
                    size={14}
                    className="text-emerald-600"
                  />

                  <span className="text-center text-[9px] font-medium text-gray-400">
                    Your order information is safe and secure
                  </span>
                </div>
              </div>

              {/* =================================================
                  NEED HELP
              ================================================= */}

              <div className="mt-4 rounded-2xl border border-gray-100 bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                    <Phone size={15} />
                  </div>

                  <div>
                    <p className="font-poppins text-[10px] font-black text-[#171717]">
                      Need Help?
                    </p>

                    <p className="mt-0.5 text-[9px] text-gray-400">
                      Contact our support team
                    </p>
                  </div>
                </div>

                <a
                  href="tel:111666111"
                  className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gray-50 py-3 font-poppins text-[10px] font-bold text-gray-700 transition hover:bg-[#fff1f1] hover:text-[#ed1c24]"
                >
                  <Phone size={13} />
                  111-666-111
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          BOTTOM CTA
      ====================================================== */}

      <section className="border-t border-gray-100 bg-white">
        <Container>
          <div className="flex flex-col items-center justify-between gap-5 py-8 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-poppins text-sm font-black text-[#171717]">
                Craving something else?
              </p>

              <p className="mt-1 text-[10px] text-gray-400">
                Explore more delicious dishes from our menu.
              </p>
            </div>

            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-xl bg-[#171717] px-5 py-3 font-poppins text-xs font-bold text-white transition hover:bg-[#ed1c24]"
            >
              Explore Menu
              <ArrowRight size={15} />
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default OrderSuccess;