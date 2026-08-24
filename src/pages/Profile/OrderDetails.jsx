import { useMemo } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  CreditCard,
  HelpCircle,
  MapPin,
  Package,
  Phone,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Truck,
  User,
  XCircle,
} from "lucide-react";

import Container from "../../components/common/Container";

const OrderDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  /*
   * =========================================================
   * ORDER DATA
   * =========================================================
   *
   * MyOrders.jsx se:
   *
   * <Link
   *   to={`/profile/orders/${order.id}`}
   *   state={{ order }}
   * />
   *
   * Agar state available hai to wahi order use hoga.
   *
   * Backend connect hone ke baad yahan API se order fetch
   * kar sakte ho.
   */

  const order = location.state?.order || {
    id: id || "LD-102458",
    date: "24 Aug 2026",
    time: "07:42 PM",
    status: "Delivered",

    items: [
      {
        name: "Zinger Burger",
        quantity: 2,
        price: 650,
      },
      {
        name: "Chicken Roll",
        quantity: 1,
        price: 350,
      },
    ],

    subtotal: 1650,
    delivery: 150,
    total: 1800,

    address: "Gulberg, Lahore",

    customer: {
      name: "Muhammad Muzammil",
      phone: "0300 1234567",
      email: "muzammil@example.com",
    },

    paymentMethod: "Cash on Delivery",

    notes: "Please deliver at the main gate.",

    estimatedDelivery: "25–35 minutes",
  };

  // =========================================================
  // STATUS CONFIG
  // =========================================================

  const statusConfig = useMemo(() => {
    switch (order.status) {
      case "Delivered":
        return {
          icon: CheckCircle2,
          bg: "bg-emerald-50",
          border: "border-emerald-100",
          text: "text-emerald-600",
          dot: "bg-emerald-500",
          label: "Delivered",
        };

      case "Out for Delivery":
        return {
          icon: Truck,
          bg: "bg-blue-50",
          border: "border-blue-100",
          text: "text-blue-600",
          dot: "bg-blue-500",
          label: "Out for Delivery",
        };

      case "Preparing":
        return {
          icon: Clock3,
          bg: "bg-amber-50",
          border: "border-amber-100",
          text: "text-amber-600",
          dot: "bg-amber-500",
          label: "Preparing",
        };

      case "Cancelled":
        return {
          icon: XCircle,
          bg: "bg-red-50",
          border: "border-red-100",
          text: "text-red-500",
          dot: "bg-red-500",
          label: "Cancelled",
        };

      default:
        return {
          icon: Package,
          bg: "bg-gray-50",
          border: "border-gray-100",
          text: "text-gray-600",
          dot: "bg-gray-400",
          label: order.status || "Processing",
        };
    }
  }, [order.status]);

  const StatusIcon = statusConfig.icon;

  // =========================================================
  // ORDER STATUS STEPS
  // =========================================================

  const statusSteps = [
    {
      key: "placed",
      title: "Order Placed",
      description: "We've received your order",
      icon: ShoppingBag,
    },
    {
      key: "confirmed",
      title: "Order Confirmed",
      description: "Restaurant accepted your order",
      icon: CheckCircle2,
    },
    {
      key: "preparing",
      title: "Preparing",
      description: "Your food is being prepared",
      icon: Clock3,
    },
    {
      key: "delivery",
      title: "Out for Delivery",
      description: "Your order is on the way",
      icon: Truck,
    },
    {
      key: "delivered",
      title: "Delivered",
      description: "Enjoy your delicious meal",
      icon: CheckCircle2,
    },
  ];

  const getCurrentStep = () => {
    switch (order.status) {
      case "Pending":
        return 1;

      case "Confirmed":
        return 2;

      case "Preparing":
        return 3;

      case "Out for Delivery":
        return 4;

      case "Delivered":
        return 5;

      case "Cancelled":
        return 0;

      default:
        return 1;
    }
  };

  const currentStep = getCurrentStep();

  // =========================================================
  // HELPERS
  // =========================================================

  const formatPrice = (value) => {
    return Number(value || 0).toLocaleString("en-PK");
  };

  const handleBack = () => {
    navigate("/profile/orders");
  };

  // =========================================================
  // MAIN
  // =========================================================

  return (
    <main className="min-h-screen bg-[#fffaf7] pb-20">
      {/* =====================================================
          HEADER
      ====================================================== */}

      <section className="border-b border-gray-100 bg-white">
        <Container>
          <div className="flex min-h-[78px] items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-2 font-poppins text-xs font-bold text-gray-500 transition hover:text-[#ed1c24]"
            >
              <ArrowLeft size={16} />
              Back to My Orders
            </button>

            <div className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 sm:flex">
              <ShieldCheck
                size={15}
                className="text-emerald-600"
              />

              <span className="font-poppins text-[9px] font-black text-emerald-700">
                Secure Order
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <Container>
        <div className="py-7 sm:py-10 lg:py-12">
          {/* =================================================
              PAGE TITLE
          ================================================= */}

          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#ed1c24]" />

                <span className="font-poppins text-[10px] font-black uppercase tracking-[0.16em] text-[#ed1c24]">
                  Order Details
                </span>
              </div>

              <h1 className="mt-2 font-poppins text-2xl font-black tracking-tight text-[#171717] sm:text-3xl">
                #{order.id}
              </h1>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px] text-gray-400">
                <span className="flex items-center gap-1">
                  <CalendarDays size={12} />
                  {order.date}
                </span>

                <span className="h-3 w-px bg-gray-200" />

                <span>{order.time}</span>
              </div>
            </div>

            <div
              className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-2 ${statusConfig.bg} ${statusConfig.border}`}
            >
              <StatusIcon
                size={15}
                className={statusConfig.text}
              />

              <span
                className={`font-poppins text-[10px] font-black ${statusConfig.text}`}
              >
                {statusConfig.label}
              </span>
            </div>
          </div>

          {/* =================================================
              ACTIVE ORDER BANNER
          ================================================= */}

          {order.status !== "Delivered" &&
            order.status !== "Cancelled" && (
              <div className="mt-6 overflow-hidden rounded-[24px] bg-[#171717]">
                <div className="relative p-5 sm:p-6">
                  <div className="absolute -right-10 -top-16 h-36 w-36 rounded-full bg-[#ed1c24]/20 blur-2xl" />

                  <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ed1c24] text-white">
                        <Truck size={20} />
                      </div>

                      <div>
                        <p className="font-poppins text-xs font-black text-white">
                          Your order is on its way
                        </p>

                        <p className="mt-1 font-poppins text-[10px] text-gray-400">
                          Estimated delivery in{" "}
                          <span className="font-bold text-white">
                            {order.estimatedDelivery ||
                              "25–35 minutes"}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2">
                      <Clock3
                        size={14}
                        className="text-[#ed1c24]"
                      />

                      <span className="font-poppins text-[10px] font-bold text-gray-300">
                        Live Order Tracking
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

          {/* =================================================
              CANCELLED BANNER
          ================================================= */}

          {order.status === "Cancelled" && (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-4">
              <XCircle
                size={19}
                className="mt-0.5 shrink-0 text-red-500"
              />

              <div>
                <p className="font-poppins text-xs font-black text-red-700">
                  This order was cancelled
                </p>

                <p className="mt-1 font-poppins text-[10px] leading-5 text-red-500">
                  This order is no longer being processed. If you
                  believe this was a mistake, please contact our
                  support team.
                </p>
              </div>
            </div>
          )}

          {/* =================================================
              MAIN GRID
          ================================================= */}

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_370px]">
            {/* =================================================
                LEFT COLUMN
            ================================================= */}

            <div className="space-y-6">
              {/* ===============================================
                  ORDER TRACKING
              ================================================ */}

              <section className="rounded-[26px] border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)] sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-poppins text-base font-black text-[#171717]">
                      Order Tracking
                    </h2>

                    <p className="mt-1 font-poppins text-[10px] text-gray-400">
                      Follow your order from kitchen to doorstep
                    </p>
                  </div>

                  <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24] sm:flex">
                    <Truck size={18} />
                  </div>
                </div>

                {order.status === "Cancelled" ? (
                  <div className="mt-7 rounded-2xl bg-red-50 p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-500">
                        <XCircle size={19} />
                      </div>

                      <div>
                        <p className="font-poppins text-xs font-black text-red-700">
                          Order Cancelled
                        </p>

                        <p className="mt-1 font-poppins text-[10px] text-red-500">
                          Order tracking is unavailable for
                          cancelled orders.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-8">
                    <div className="relative">
                      {/* Desktop connecting line */}

                      <div className="absolute left-[22px] top-6 hidden h-[calc(100%-48px)] w-px bg-gray-200 sm:block" />

                      <div className="space-y-7">
                        {statusSteps.map((step, index) => {
                          const StepIcon = step.icon;
                          const stepNumber = index + 1;

                          const completed =
                            currentStep >= stepNumber;

                          const current =
                            currentStep === stepNumber;

                          return (
                            <div
                              key={step.key}
                              className="relative flex items-start gap-4"
                            >
                              <div
                                className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                                  completed
                                    ? "border-[#ed1c24] bg-[#ed1c24] text-white"
                                    : "border-gray-200 bg-white text-gray-400"
                                }`}
                              >
                                {completed &&
                                !current ? (
                                  <Check size={17} />
                                ) : (
                                  <StepIcon size={17} />
                                )}
                              </div>

                              <div className="min-w-0 pt-0.5">
                                <div className="flex flex-wrap items-center gap-2">
                                  <p
                                    className={`font-poppins text-xs font-black ${
                                      completed
                                        ? "text-[#171717]"
                                        : "text-gray-400"
                                    }`}
                                  >
                                    {step.title}
                                  </p>

                                  {current && (
                                    <span className="rounded-full bg-[#fff1f1] px-2 py-0.5 font-poppins text-[8px] font-black text-[#ed1c24]">
                                      Current
                                    </span>
                                  )}
                                </div>

                                <p
                                  className={`mt-1 font-poppins text-[10px] ${
                                    completed
                                      ? "text-gray-400"
                                      : "text-gray-300"
                                  }`}
                                >
                                  {step.description}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* ===============================================
                  ORDER ITEMS
              ================================================ */}

              <section className="overflow-hidden rounded-[26px] border border-gray-100 bg-white shadow-[0_10px_35px_rgba(0,0,0,0.04)]">
                <div className="border-b border-gray-100 px-5 py-5 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-poppins text-base font-black text-[#171717]">
                        Order Items
                      </h2>

                      <p className="mt-1 font-poppins text-[10px] text-gray-400">
                        {order.items.length}{" "}
                        {order.items.length === 1
                          ? "item"
                          : "items"}{" "}
                        in this order
                      </p>
                    </div>

                    <ShoppingBag
                      size={18}
                      className="text-[#ed1c24]"
                    />
                  </div>
                </div>

                <div className="divide-y divide-gray-100">
                  {order.items.map((item, index) => (
                    <div
                      key={`${item.name}-${index}`}
                      className="flex items-center gap-4 px-5 py-4 sm:px-6"
                    >
                      {/* Product Placeholder */}

                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#fff5f5]">
                        <ShoppingBag
                          size={22}
                          className="text-[#ed1c24]"
                        />
                      </div>

                      {/* Product Info */}

                      <div className="min-w-0 flex-1">
                        <p className="font-poppins text-xs font-black text-[#171717]">
                          {item.name}
                        </p>

                        <p className="mt-1 font-poppins text-[10px] text-gray-400">
                          Rs. {formatPrice(item.price)} ×{" "}
                          {item.quantity}
                        </p>
                      </div>

                      {/* Price */}

                      <div className="text-right">
                        <p className="font-poppins text-xs font-black text-[#ed1c24]">
                          Rs.{" "}
                          {formatPrice(
                            item.price * item.quantity
                          )}
                        </p>

                        <p className="mt-1 font-poppins text-[9px] text-gray-400">
                          {item.quantity}{" "}
                          {item.quantity === 1
                            ? "item"
                            : "items"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ===============================================
                  DELIVERY INFORMATION
              ================================================ */}

              <section className="rounded-[26px] border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)] sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                    <MapPin size={18} />
                  </div>

                  <div>
                    <h2 className="font-poppins text-base font-black text-[#171717]">
                      Delivery Information
                    </h2>

                    <p className="mt-0.5 font-poppins text-[10px] text-gray-400">
                      Where your order will be delivered
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl bg-[#fafafa] p-4">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-[#ed1c24]"
                    />

                    <div>
                      <p className="font-poppins text-[9px] font-black uppercase tracking-wider text-gray-400">
                        Delivery Address
                      </p>

                      <p className="mt-1 font-poppins text-xs font-bold leading-5 text-gray-700">
                        {order.address}
                      </p>
                    </div>
                  </div>
                </div>

                {order.notes && (
                  <div className="mt-3 rounded-2xl border border-amber-100 bg-amber-50 p-4">
                    <p className="font-poppins text-[9px] font-black uppercase tracking-wider text-amber-600">
                      Order Notes
                    </p>

                    <p className="mt-1 font-poppins text-[10px] leading-5 text-amber-700">
                      {order.notes}
                    </p>
                  </div>
                )}
              </section>

              {/* ===============================================
                  CUSTOMER INFORMATION
              ================================================ */}

              {order.customer && (
                <section className="rounded-[26px] border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)] sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                      <User size={18} />
                    </div>

                    <div>
                      <h2 className="font-poppins text-base font-black text-[#171717]">
                        Customer Information
                      </h2>

                      <p className="mt-0.5 font-poppins text-[10px] text-gray-400">
                        Contact information used for this order
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-xl bg-[#fafafa] p-4">
                      <p className="font-poppins text-[9px] font-black uppercase tracking-wider text-gray-400">
                        Name
                      </p>

                      <p className="mt-1 font-poppins text-xs font-bold text-gray-700">
                        {order.customer.name}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#fafafa] p-4">
                      <p className="font-poppins text-[9px] font-black uppercase tracking-wider text-gray-400">
                        Phone
                      </p>

                      <p className="mt-1 font-poppins text-xs font-bold text-gray-700">
                        {order.customer.phone}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#fafafa] p-4">
                      <p className="font-poppins text-[9px] font-black uppercase tracking-wider text-gray-400">
                        Email
                      </p>

                      <p className="mt-1 truncate font-poppins text-xs font-bold text-gray-700">
                        {order.customer.email}
                      </p>
                    </div>
                  </div>
                </section>
              )}
            </div>

            {/* =================================================
                RIGHT COLUMN
            ================================================= */}

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="space-y-4">
                {/* =============================================
                    PAYMENT SUMMARY
                ============================================== */}

                <section className="overflow-hidden rounded-[26px] border border-gray-100 bg-white shadow-[0_15px_45px_rgba(0,0,0,0.055)]">
                  <div className="border-b border-gray-100 px-5 py-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="font-poppins text-base font-black text-[#171717]">
                          Payment Summary
                        </h2>

                        <p className="mt-1 font-poppins text-[10px] text-gray-400">
                          Complete order total
                        </p>
                      </div>

                      <CreditCard
                        size={18}
                        className="text-[#ed1c24]"
                      />
                    </div>
                  </div>

                  <div className="px-5 py-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-poppins text-xs text-gray-400">
                          Subtotal
                        </span>

                        <span className="font-poppins text-xs font-bold text-gray-700">
                          Rs. {formatPrice(order.subtotal)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="font-poppins text-xs text-gray-400">
                          Delivery Fee
                        </span>

                        <span className="font-poppins text-xs font-bold text-gray-700">
                          Rs. {formatPrice(order.delivery)}
                        </span>
                      </div>

                      <div className="my-4 h-px bg-gray-100" />

                      <div className="flex items-center justify-between">
                        <span className="font-poppins text-sm font-black text-[#171717]">
                          Total
                        </span>

                        <span className="font-poppins text-xl font-black text-[#ed1c24]">
                          Rs. {formatPrice(order.total)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#fafafa] p-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-500 shadow-sm">
                        <CreditCard size={15} />
                      </div>

                      <div>
                        <p className="font-poppins text-[9px] font-black uppercase tracking-wider text-gray-400">
                          Payment Method
                        </p>

                        <p className="mt-0.5 font-poppins text-[10px] font-bold text-gray-700">
                          {order.paymentMethod ||
                            "Cash on Delivery"}
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* =============================================
                    ORDER META
                ============================================== */}

                <section className="rounded-[26px] border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)]">
                  <h2 className="font-poppins text-sm font-black text-[#171717]">
                    Order Information
                  </h2>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-poppins text-[10px] text-gray-400">
                        Order ID
                      </span>

                      <span className="font-poppins text-[10px] font-black text-gray-700">
                        #{order.id}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-poppins text-[10px] text-gray-400">
                        Date
                      </span>

                      <span className="font-poppins text-[10px] font-bold text-gray-700">
                        {order.date}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-poppins text-[10px] text-gray-400">
                        Time
                      </span>

                      <span className="font-poppins text-[10px] font-bold text-gray-700">
                        {order.time}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-poppins text-[10px] text-gray-400">
                        Status
                      </span>

                      <span
                        className={`font-poppins text-[10px] font-black ${statusConfig.text}`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                </section>

                {/* =============================================
                    ACTIONS
                ============================================== */}

                <section className="rounded-[26px] border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)]">
                  <div className="space-y-2.5">
                    {order.status === "Delivered" && (
                      <Link
                        to="/menu"
                        className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#ed1c24] font-poppins text-xs font-black text-white shadow-[0_8px_20px_rgba(237,28,36,0.18)] transition hover:-translate-y-0.5 hover:bg-[#c91017]"
                      >
                        <RefreshCw size={15} />
                        Order Again
                      </Link>
                    )}

                    <Link
                      to="/menu"
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white font-poppins text-xs font-black text-gray-700 transition hover:border-[#ed1c24] hover:bg-[#fff5f5] hover:text-[#ed1c24]"
                    >
                      <ShoppingBag size={15} />
                      Browse Menu
                    </Link>

                    <Link
                      to="/profile/orders"
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white font-poppins text-xs font-black text-gray-700 transition hover:bg-gray-50"
                    >
                      <ArrowLeft size={15} />
                      All Orders
                    </Link>
                  </div>
                </section>

                {/* =============================================
                    HELP
                ============================================== */}

                <section className="rounded-[26px] bg-[#171717] p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ed1c24] text-white">
                      <HelpCircle size={18} />
                    </div>

                    <div>
                      <p className="font-poppins text-xs font-black text-white">
                        Need help with your order?
                      </p>

                      <p className="mt-1 font-poppins text-[10px] leading-5 text-gray-400">
                        Our support team is here to help you.
                      </p>

                      <a
                        href="tel:+923001234567"
                        className="mt-3 inline-flex items-center gap-1.5 font-poppins text-[10px] font-black text-white transition hover:text-[#ed1c24]"
                      >
                        <Phone size={12} />
                        Contact Support
                        <ChevronRight size={12} />
                      </a>
                    </div>
                  </div>
                </section>

                {/* SECURITY */}

                <div className="flex items-center justify-center gap-2 px-2">
                  <ShieldCheck
                    size={14}
                    className="text-emerald-600"
                  />

                  <span className="font-poppins text-[9px] font-medium text-gray-400">
                    Your order information is secure
                  </span>
                </div>
              </div>
            </aside>
          </div>

          {/* =================================================
              BOTTOM CTA
          ================================================= */}

          <section className="mt-8 overflow-hidden rounded-[28px] bg-[#171717]">
            <div className="relative px-6 py-8 sm:px-10">
              <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-[#ed1c24]/20 blur-3xl" />

              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-poppins text-[9px] font-black uppercase tracking-[0.16em] text-[#ed1c24]">
                    Lahori Darbar
                  </p>

                  <h2 className="mt-2 font-poppins text-lg font-black text-white sm:text-xl">
                    Craving something delicious?
                  </h2>

                  <p className="mt-1 font-poppins text-[10px] text-gray-400">
                    Explore our menu and place your next order.
                  </p>
                </div>

                <Link
                  to="/menu"
                  className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#ed1c24] px-5 py-3 font-poppins text-[10px] font-black text-white transition hover:bg-[#c91017]"
                >
                  Explore Menu
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </Container>
    </main>
  );
};

export default OrderDetails;