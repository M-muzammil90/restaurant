// ─── OrderSuccess.jsx ────────────────────────────────────────────────────────

import { useEffect, useState } from "react";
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
  CheckCircle2,
} from "lucide-react";

import Container from "../../components/common/Container";

const STATUS_STEPS = [
  { id: "confirmed", label: "Confirmed", desc: "Order received", icon: Check },
  { id: "preparing", label: "Preparing", desc: "Kitchen is working", icon: Utensils },
  { id: "delivered", label: "Delivered", desc: "Enjoy your meal", icon: Truck },
];

const OrderSuccess = () => {
  const location = useLocation();
  const [copied, setCopied] = useState(false);

  const order = location.state?.order;

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Protect page if accessed without order data
  if (!order) {
    return <Navigate to="/menu" replace />;
  }

  // Handle Copy Order ID
  const handleCopyOrderId = async () => {
    if (!order?.id) return;
    try {
      await navigator.clipboard.writeText(order.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Unable to copy order ID:", error);
    }
  };

  // Format Date and Time
  const orderDateObj = order.createdAt ? new Date(order.createdAt) : new Date();
  const formattedDate = orderDateObj.toLocaleDateString("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const formattedTime = orderDateObj.toLocaleTimeString("en-PK", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const paymentLabel = order.paymentMethod === "online" ? "Online Payment" : "Cash on Delivery";
  const currentStatus = order.status?.toLowerCase() || "confirmed";

  return (
    <main className="min-h-screen bg-[#fffaf7] pt-20">
      {/* HERO / SUCCESS HEADER */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-white">
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#ed1c24]/5 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-[#c8922a]/10 blur-3xl" />

        <Container>
          <div className="relative flex flex-col items-center py-10 text-center sm:py-14 lg:py-16">
            {/* Success Icon */}
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-emerald-400/20 blur-2xl" />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-4 border-emerald-50 bg-emerald-500 text-white shadow-xl sm:h-24 sm:w-24">
                <Check size={40} strokeWidth={3} className="sm:h-12 sm:w-12" />
              </div>
            </div>

            {/* Heading */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-center gap-2">
                <Utensils size={14} className="text-[#c8922a]" />
                <span className="font-poppins text-xs font-bold uppercase tracking-[0.2em] text-[#c8922a]">
                  Lahori Darbar
                </span>
                <Utensils size={14} className="text-[#c8922a]" />
              </div>

              <h1 className="font-poppins text-3xl font-black tracking-tight text-[#171717] sm:text-4xl lg:text-5xl">
                Order Confirmed!
              </h1>

              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-gray-500 sm:text-sm">
                Thank you for ordering from Lahori Darbar. Your meal is being prepared and will be on its way shortly.
              </p>
            </div>

            {/* Order ID Pill */}
            <div className="mt-6 flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50/80 px-4 py-2 backdrop-blur-sm">
              <ReceiptText size={15} className="text-[#ed1c24]" />
              <span className="font-poppins text-xs font-medium text-gray-500">Order ID:</span>
              <span className="font-poppins text-xs font-bold text-[#171717]">{order.id}</span>
              <button
                type="button"
                onClick={handleCopyOrderId}
                className="ml-1 flex h-6 w-6 items-center justify-center rounded-full text-gray-400 transition hover:bg-white hover:text-[#ed1c24]"
                aria-label="Copy order ID"
                title="Copy order ID"
              >
                {copied ? <CheckCircle2 size={13} className="text-emerald-600" /> : <Copy size={13} />}
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* MAIN CONTENT GRID */}
      <section className="py-8 sm:py-10 lg:py-12">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_400px]">
            {/* LEFT COLUMN */}
            <div className="space-y-6">
              {/* Order Status Timeline */}
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="font-poppins text-base font-black text-[#171717]">Order Status</h2>
                    <p className="mt-0.5 text-xs text-gray-400">We&apos;ll keep you updated about your order.</p>
                  </div>
                  <span className="rounded-full bg-amber-50 px-3 py-1 font-poppins text-xs font-bold text-amber-700">
                    {order.status || "Pending"}
                  </span>
                </div>

                {/* Progress Bar & Steps */}
                <div className="mt-8">
                  <div className="relative">
                    {/* Background Progress Track */}
                    <div className="absolute left-[15%] right-[15%] top-5 h-1 -translate-y-1/2 rounded-full bg-gray-100" />
                    
                    {/* Dynamic Active Line */}
                    <div
                      className="absolute left-[15%] top-5 h-1 -translate-y-1/2 rounded-full bg-emerald-500 transition-all duration-500"
                      style={{
                        width: currentStatus === "delivered" ? "70%" : currentStatus === "preparing" ? "35%" : "0%",
                      }}
                    />

                    <div className="relative grid grid-cols-3 gap-2">
                      {STATUS_STEPS.map((step, index) => {
                        const StepIcon = step.icon;
                        const isCompleted = index === 0 || (currentStatus === "preparing" && index <= 1) || currentStatus === "delivered";
                        const isCurrent = (currentStatus === "confirmed" && index === 0) || (currentStatus === "preparing" && index === 1) || (currentStatus === "delivered" && index === 2);

                        return (
                          <div key={step.id} className="flex flex-col items-center text-center">
                            <div
                              className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                                isCompleted
                                  ? "bg-emerald-500 text-white shadow-md shadow-emerald-200"
                                  : isCurrent
                                  ? "bg-amber-500 text-white shadow-md shadow-amber-200"
                                  : "bg-gray-100 text-gray-400"
                              }`}
                            >
                              <StepIcon size={18} strokeWidth={2.5} />
                            </div>
                            <p className="mt-3 font-poppins text-xs font-bold text-[#171717]">{step.label}</p>
                            <p className="mt-0.5 text-[10px] text-gray-400">{step.desc}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
                  <div>
                    <h2 className="font-poppins text-base font-black text-[#171717]">Your Order</h2>
                    <p className="mt-0.5 text-xs text-gray-400">
                      {order.items?.length || 0} {order.items?.length === 1 ? "item" : "items"} ordered
                    </p>
                  </div>
                  <ShoppingBag size={20} className="text-[#ed1c24]" />
                </div>

                <div className="divide-y divide-gray-100">
                  {order.items?.map((item, idx) => (
                    <div key={item.id || idx} className="flex gap-4 px-5 py-4 sm:px-6">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#fff5f5] p-1.5 sm:h-18 sm:w-18">
                        <img
                          src={item.image || "/placeholder-food.png"}
                          alt={item.name}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex justify-between gap-2">
                          <div>
                            <h3 className="line-clamp-1 font-poppins text-xs font-bold text-[#171717] sm:text-sm">
                              {item.name}
                            </h3>
                            {item.category && (
                              <p className="text-[10px] text-gray-400">{item.category}</p>
                            )}
                          </div>
                          <p className="shrink-0 font-poppins text-xs font-bold text-[#ed1c24] sm:text-sm">
                            Rs. {(Number(item.price) * Number(item.quantity)).toLocaleString("en-PK")}
                          </p>
                        </div>

                        <div className="flex items-center justify-between text-[11px]">
                          <span className="rounded-md bg-gray-100 px-2 py-0.5 font-medium text-gray-600">
                            Qty: {item.quantity}
                          </span>
                          <span className="text-gray-400">
                            Rs. {Number(item.price).toLocaleString("en-PK")} each
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Info */}
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h2 className="font-poppins text-base font-black text-[#171717]">Delivery Details</h2>
                    <p className="mt-0.5 text-xs text-gray-400">Destination for your order</p>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Customer</p>
                    <p className="mt-1 font-poppins text-xs font-bold text-[#171717]">{order.customer?.name || "N/A"}</p>
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                      <Phone size={12} />
                      {order.customer?.phone || "N/A"}
                    </div>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Address</p>
                    <p className="mt-1 font-poppins text-xs font-bold text-[#171717]">{order.customer?.city || "Lahore"}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-gray-500">
                      {order.customer?.address || "No address provided"}
                    </p>
                  </div>
                </div>

                {order.customer?.notes && (
                  <div className="mt-4 rounded-xl border border-amber-200/60 bg-amber-50/50 p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700">Order Notes</p>
                    <p className="mt-1 text-xs text-amber-900">{order.customer.notes}</p>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN (STICKY SUMMARY) */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                <div className="border-b border-gray-100 px-5 py-4 sm:px-6">
                  <h2 className="font-poppins text-base font-black text-[#171717]">Order Summary</h2>
                  <p className="mt-0.5 text-xs text-gray-400">Lahori Darbar Receipt</p>
                </div>

                {/* Date & Payment Badges */}
                <div className="grid grid-cols-2 gap-3 px-5 py-4 sm:px-6">
                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-[10px] font-bold uppercase text-gray-400">Order Date</p>
                    <p className="mt-1 font-poppins text-xs font-bold text-[#171717]">{formattedDate}</p>
                    <p className="text-[10px] text-gray-400">{formattedTime}</p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-[10px] font-bold uppercase text-gray-400">Payment</p>
                    <p className="mt-1 font-poppins text-xs font-bold text-[#171717]">{paymentLabel}</p>
                    <p className={`text-[10px] font-medium ${order.paymentMethod === "online" ? "text-emerald-600" : "text-amber-600"}`}>
                      {order.paymentMethod === "online" ? "Paid online" : "Pay on delivery"}
                    </p>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="border-t border-gray-100 px-5 py-4 sm:px-6">
                  <div className="space-y-2.5">
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-bold text-gray-800">
                        Rs. {Number(order.subtotal || 0).toLocaleString("en-PK")}
                      </span>
                    </div>

                    <div className="flex justify-between text-xs text-gray-600">
                      <span>Delivery Fee</span>
                      <span className="font-bold text-gray-800">
                        Rs. {Number(order.deliveryFee || 0).toLocaleString("en-PK")}
                      </span>
                    </div>

                    <div className="my-2 h-px bg-gray-100" />

                    <div className="flex justify-between items-center">
                      <span className="font-poppins text-sm font-black text-[#171717]">Total Paid</span>
                      <span className="font-poppins text-lg font-black text-[#ed1c24]">
                        Rs. {Number(order.grandTotal || 0).toLocaleString("en-PK")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Estimated Delivery Banner */}
                <div className="border-t border-gray-100 px-5 py-4 sm:px-6">
                  <div className="flex items-center gap-3 rounded-xl border border-amber-200/80 bg-[#fffaf0] p-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fff0c7] text-[#c8922a]">
                      <Clock3 size={18} />
                    </div>
                    <div>
                      <p className="font-poppins text-xs font-bold text-gray-900">Estimated Delivery</p>
                      <p className="text-[11px] text-gray-500">
                        Arriving in <span className="font-bold text-gray-800">25–35 minutes</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="space-y-2.5 border-t border-gray-100 p-5 sm:p-6">
                  <Link
                    to="/profile/orders"
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#ed1c24] font-poppins text-xs font-bold text-white shadow-md shadow-red-200 transition-all hover:bg-[#c91017]"
                  >
                    <ReceiptText size={16} />
                    View My Orders
                    <ArrowRight size={15} />
                  </Link>

                  <Link
                    to="/menu"
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white font-poppins text-xs font-bold text-gray-700 transition hover:border-[#ed1c24] hover:bg-red-50/30 hover:text-[#ed1c24]"
                  >
                    <ShoppingBag size={16} />
                    Continue Shopping
                  </Link>
                </div>

                {/* Security Footer */}
                <div className="flex items-center justify-center gap-2 border-t border-gray-100 bg-gray-50/50 px-5 py-3">
                  <ShieldCheck size={14} className="text-emerald-600" />
                  <span className="text-[10px] font-medium text-gray-400">Order verified and protected</span>
                </div>
              </div>

              {/* Support Card */}
              <div className="mt-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                    <Phone size={16} />
                  </div>
                  <div>
                    <p className="font-poppins text-xs font-bold text-[#171717]">Need Assistance?</p>
                    <p className="text-[10px] text-gray-400">Reach out to our helpline</p>
                  </div>
                </div>

                <a
                  href="tel:111666111"
                  className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gray-50 py-2.5 font-poppins text-xs font-bold text-gray-700 transition hover:bg-[#fff1f1] hover:text-[#ed1c24]"
                >
                  <Phone size={13} />
                  111-666-111
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-gray-100 bg-white py-8">
        <Container>
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-poppins text-base font-black text-[#171717]">Craving something else?</p>
              <p className="mt-0.5 text-xs text-gray-400">Explore more delicious authentic dishes from our full menu.</p>
            </div>

            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-xl bg-[#171717] px-5 py-2.5 font-poppins text-xs font-bold text-white transition hover:bg-[#ed1c24]"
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