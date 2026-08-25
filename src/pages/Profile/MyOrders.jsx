// ─── MyOrders.jsx ─────────────────────────────────────────────────────────────

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Package,
  ShoppingBag,
  Truck,
  XCircle,
  ChevronRight,
  ReceiptText,
} from "lucide-react";

import Container from "../../components/common/Container";

const DEMO_ORDERS = [
  {
    id: "LD-102458",
    date: "24 Aug 2026",
    time: "07:42 PM",
    status: "Delivered",
    items: [
      { name: "Zinger Burger", quantity: 2, price: 650 },
      { name: "Chicken Roll", quantity: 1, price: 350 },
    ],
    subtotal: 1650,
    delivery: 150,
    total: 1800,
    address: "Gulberg III, Lahore",
  },
  {
    id: "LD-102417",
    date: "22 Aug 2026",
    time: "08:15 PM",
    status: "Out for Delivery",
    items: [
      { name: "Lahori Special Burger", quantity: 1, price: 850 },
      { name: "Loaded Fries", quantity: 1, price: 450 },
    ],
    subtotal: 1300,
    delivery: 150,
    total: 1450,
    address: "Johar Town, Lahore",
  },
  {
    id: "LD-102361",
    date: "20 Aug 2026",
    time: "06:30 PM",
    status: "Preparing",
    items: [{ name: "Chicken Wings", quantity: 2, price: 550 }],
    subtotal: 1100,
    delivery: 150,
    total: 1250,
    address: "DHA Phase 5, Lahore",
  },
  {
    id: "LD-102298",
    date: "18 Aug 2026",
    time: "09:10 PM",
    status: "Cancelled",
    items: [{ name: "Cheese Burger", quantity: 1, price: 700 }],
    subtotal: 700,
    delivery: 150,
    total: 850,
    address: "Model Town, Lahore",
  },
];

const MyOrders = () => {
  const [activeTab, setActiveTab] = useState("All");
  const orders = DEMO_ORDERS;

  const getStatusConfig = (status) => {
    switch (status) {
      case "Delivered":
        return {
          icon: CheckCircle2,
          bg: "bg-emerald-50 border-emerald-200/60",
          text: "text-emerald-700",
          dot: "bg-emerald-500",
        };
      case "Out for Delivery":
        return {
          icon: Truck,
          bg: "bg-blue-50 border-blue-200/60",
          text: "text-blue-700",
          dot: "bg-blue-500",
        };
      case "Preparing":
        return {
          icon: Clock3,
          bg: "bg-amber-50 border-amber-200/60",
          text: "text-amber-700",
          dot: "bg-amber-500",
        };
      case "Cancelled":
        return {
          icon: XCircle,
          bg: "bg-rose-50 border-rose-200/60",
          text: "text-rose-700",
          dot: "bg-rose-500",
        };
      default:
        return {
          icon: Package,
          bg: "bg-gray-50 border-gray-200/60",
          text: "text-gray-700",
          dot: "bg-gray-400",
        };
    }
  };

  const activeOrders = orders.filter(
    (order) => order.status === "Preparing" || order.status === "Out for Delivery"
  );
  const deliveredOrders = orders.filter((order) => order.status === "Delivered");
  const cancelledOrders = orders.filter((order) => order.status === "Cancelled");

  // Tab Filtering Logic
  const filteredOrders = orders.filter((order) => {
    if (activeTab === "Active") return order.status === "Preparing" || order.status === "Out for Delivery";
    if (activeTab === "Delivered") return order.status === "Delivered";
    if (activeTab === "Cancelled") return order.status === "Cancelled";
    return true;
  });

  /* EMPTY STATE */
  if (orders.length === 0) {
    return (
      <main className="min-h-screen bg-[#fffaf7] pb-20 pt-28">
        <Container>
          <div className="mx-auto max-w-md">
            <div className="rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm sm:p-12">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#fff1f1] text-[#ed1c24]">
                <ShoppingBag size={36} />
              </div>

              <h1 className="mt-6 font-poppins text-2xl font-black text-[#171717]">
                No Orders Placed Yet
              </h1>

              <p className="mt-2.5 font-poppins text-xs leading-relaxed text-gray-400 sm:text-sm">
                Looks like you haven&apos;t ordered any Lahore Darbar delicacies yet. Check out our menu!
              </p>

              <Link
                to="/menu"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#ed1c24] px-6 py-3.5 font-poppins text-xs font-bold text-white shadow-lg shadow-red-200 transition-all hover:bg-[#c91017]"
              >
                Explore Menu
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffaf7] pb-20 pt-24 sm:pt-28">
      <Container>
        {/* HEADER SECTION */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#ed1c24]" />
              <span className="font-poppins text-[10px] font-black uppercase tracking-[0.2em] text-[#ed1c24]">
                Customer Dashboard
              </span>
            </div>

            <h1 className="mt-1.5 font-poppins text-3xl font-black tracking-tight text-[#171717] sm:text-4xl">
              My Orders
            </h1>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              View and track all your previous & live Lahori Darbar orders.
            </p>
          </div>

          <Link
            to="/menu"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#ed1c24] px-5 py-3 font-poppins text-xs font-bold text-white shadow-md shadow-red-200 transition-all hover:bg-[#c91017]"
          >
            <ShoppingBag size={16} />
            Order Fresh Meal
          </Link>
        </div>

        {/* METRICS SUMMARY CARDS */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                <Package size={20} />
              </div>
              <span className="font-poppins text-3xl font-black text-[#171717]">{orders.length}</span>
            </div>
            <p className="mt-4 font-poppins text-xs font-bold text-gray-800">Total Orders</p>
            <p className="mt-0.5 text-[10px] text-gray-400">Lifetime history</p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Clock3 size={20} />
              </div>
              <span className="font-poppins text-3xl font-black text-[#171717]">{activeOrders.length}</span>
            </div>
            <p className="mt-4 font-poppins text-xs font-bold text-gray-800">Active Orders</p>
            <p className="mt-0.5 text-[10px] text-gray-400">Processing & Out for delivery</p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={20} />
              </div>
              <span className="font-poppins text-3xl font-black text-[#171717]">{deliveredOrders.length}</span>
            </div>
            <p className="mt-4 font-poppins text-xs font-bold text-gray-800">Delivered</p>
            <p className="mt-0.5 text-[10px] text-gray-400">Completed successfully</p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
                <XCircle size={20} />
              </div>
              <span className="font-poppins text-3xl font-black text-[#171717]">{cancelledOrders.length}</span>
            </div>
            <p className="mt-4 font-poppins text-xs font-bold text-gray-800">Cancelled</p>
            <p className="mt-0.5 text-[10px] text-gray-400">Unfulfilled orders</p>
          </div>
        </div>

        {/* ORDERS TABS & LIST */}
        <div className="mt-10">
          {/* Status Tabs */}
          <div className="mb-6 flex items-center justify-between border-b border-gray-200/80 pb-3">
            <div className="flex items-center gap-1 sm:gap-2">
              {["All", "Active", "Delivered", "Cancelled"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-xl px-3.5 py-2 font-poppins text-xs font-bold transition-all sm:px-4 ${
                    activeTab === tab
                      ? "bg-[#171717] text-white shadow-sm"
                      : "text-gray-500 hover:bg-gray-100/70 hover:text-gray-800"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <span className="hidden font-poppins text-xs font-bold text-gray-400 sm:inline-block">
              Showing {filteredOrders.length} {filteredOrders.length === 1 ? "order" : "orders"}
            </span>
          </div>

          {/* Orders Cards List */}
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const status = getStatusConfig(order.status);
              const StatusIcon = status.icon;

              return (
                <article
                  key={order.id}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-200 hover:shadow-md"
                >
                  {/* Card Header */}
                  <div className="flex flex-col gap-3 border-b border-gray-100 bg-gray-50/40 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-gray-100 text-[#ed1c24]">
                        <ReceiptText size={18} />
                      </div>

                      <div>
                        <div className="flex items-center gap-2.5">
                          <h3 className="font-poppins text-sm font-black text-[#171717]">
                            #{order.id}
                          </h3>

                          {/* Status Badge */}
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-poppins text-[10px] font-bold ${status.bg} ${status.text}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                            {order.status}
                          </span>
                        </div>

                        <div className="mt-1 flex items-center gap-2 text-[11px] text-gray-400">
                          <span className="flex items-center gap-1">
                            <CalendarDays size={12} />
                            {order.date}
                          </span>
                          <span>•</span>
                          <span>{order.time}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3">
                      <div className="text-left sm:text-right">
                        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Total Amount</p>
                        <p className="font-poppins text-base font-black text-[#ed1c24]">
                          Rs. {order.total.toLocaleString("en-PK")}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-6">
                    <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
                      {/* Items Listing */}
                      <div>
                        <p className="mb-3 text-[10px] font-black uppercase tracking-wider text-gray-400">
                          Order Items ({order.items.length})
                        </p>

                        <div className="space-y-2.5">
                          {order.items.map((item, index) => (
                            <div
                              key={`${item.name}-${index}`}
                              className="flex items-center justify-between gap-4 rounded-xl bg-gray-50/60 px-3.5 py-2.5"
                            >
                              <div className="flex items-center gap-3">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white font-poppins text-[11px] font-bold text-gray-700 shadow-sm border border-gray-100">
                                  {item.quantity}×
                                </span>
                                <p className="font-poppins text-xs font-bold text-gray-800">
                                  {item.name}
                                </p>
                              </div>

                              <span className="font-poppins text-xs font-bold text-gray-700">
                                Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Location & Quick Receipt Details */}
                      <div className="flex flex-col justify-between rounded-xl bg-gray-50/80 p-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-1.5 text-gray-500">
                            <MapPin size={14} className="shrink-0 text-[#ed1c24]" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Delivery Address</span>
                          </div>
                          <p className="font-poppins text-xs font-bold text-gray-700 line-clamp-1">
                            {order.address}
                          </p>
                        </div>

                        <div className="mt-4 border-t border-gray-200/60 pt-3">
                          <div className="flex justify-between text-[11px] text-gray-500">
                            <span>Subtotal: Rs. {order.subtotal.toLocaleString("en-PK")}</span>
                            <span>Delivery: Rs. {order.delivery.toLocaleString("en-PK")}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Footer / CTA Action */}
                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                      <div className="flex items-center gap-1.5">
                        <StatusIcon size={15} className={status.text} />
                        <span className={`font-poppins text-xs font-bold ${status.text}`}>
                          {order.status === "Delivered" ? "Order Completed" : order.status}
                        </span>
                      </div>

                      <Link
                        to={`/profile/orders/${order.id}`}
                        state={{ order }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2 font-poppins text-xs font-bold text-gray-700 shadow-sm transition hover:border-[#ed1c24] hover:bg-red-50/20 hover:text-[#ed1c24]"
                      >
                        View Order Receipt
                        <ChevronRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </main>
  );
};

export default MyOrders;