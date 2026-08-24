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
} from "lucide-react";

import Container from "../../components/common/Container";
import { useCart } from "../../context/CartContext";

const MyOrders = () => {
  const { cartItems } = useCart();

  /*
   * ---------------------------------------------------------
   * DEMO ORDERS
   * ---------------------------------------------------------
   * Later these orders API se ayengi.
   */

  const orders = [
    {
      id: "LD-102458",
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
    },

    {
      id: "LD-102417",
      date: "22 Aug 2026",
      time: "08:15 PM",
      status: "Out for Delivery",
      items: [
        {
          name: "Lahori Special Burger",
          quantity: 1,
          price: 850,
        },
        {
          name: "Loaded Fries",
          quantity: 1,
          price: 450,
        },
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
      items: [
        {
          name: "Chicken Wings",
          quantity: 2,
          price: 550,
        },
      ],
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
      items: [
        {
          name: "Cheese Burger",
          quantity: 1,
          price: 700,
        },
      ],
      subtotal: 700,
      delivery: 150,
      total: 850,
      address: "Model Town, Lahore",
    },
  ];

  const getStatusConfig = (status) => {
    switch (status) {
      case "Delivered":
        return {
          icon: CheckCircle2,
          bg: "bg-emerald-50",
          text: "text-emerald-600",
          dot: "bg-emerald-500",
        };

      case "Out for Delivery":
        return {
          icon: Truck,
          bg: "bg-blue-50",
          text: "text-blue-600",
          dot: "bg-blue-500",
        };

      case "Preparing":
        return {
          icon: Clock3,
          bg: "bg-amber-50",
          text: "text-amber-600",
          dot: "bg-amber-500",
        };

      case "Cancelled":
        return {
          icon: XCircle,
          bg: "bg-red-50",
          text: "text-red-500",
          dot: "bg-red-500",
        };

      default:
        return {
          icon: Package,
          bg: "bg-gray-50",
          text: "text-gray-600",
          dot: "bg-gray-400",
        };
    }
  };

  const activeOrders = orders.filter(
    (order) =>
      order.status === "Preparing" ||
      order.status === "Out for Delivery"
  );

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  );

  const cancelledOrders = orders.filter(
    (order) => order.status === "Cancelled"
  );

  /*
   * ---------------------------------------------------------
   * EMPTY STATE
   * ---------------------------------------------------------
   */

  if (orders.length === 0) {
    return (
      <main className="min-h-screen bg-[#fffaf7] py-10 sm:py-14">
        <Container>
          <div className="mx-auto max-w-xl">
            <div className="rounded-[28px] border border-gray-100 bg-white px-6 py-12 text-center shadow-[0_15px_50px_rgba(0,0,0,0.05)] sm:px-10">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#fff1f1] text-[#ed1c24]">
                <ShoppingBag size={34} />
              </div>

              <h1 className="mt-6 font-poppins text-2xl font-black text-[#171717]">
                No Orders Yet
              </h1>

              <p className="mx-auto mt-3 max-w-sm font-poppins text-sm leading-6 text-gray-400">
                You haven't placed any orders yet.
                Explore our delicious menu and order something
                you'll love.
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
                  shadow-[0_8px_22px_rgba(237,28,36,0.2)]
                  transition
                  hover:bg-[#c91017]
                "
              >
                Browse Menu
                <ArrowRight size={16} />
              </Link>

            </div>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffaf7] py-8 sm:py-10 lg:py-14">
      <Container>

        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#ed1c24]" />

              <span className="font-poppins text-[10px] font-black uppercase tracking-[0.16em] text-[#ed1c24]">
                My Account
              </span>
            </div>

            <h1 className="mt-2 font-poppins text-3xl font-black tracking-tight text-[#171717] sm:text-4xl">
              My Orders
            </h1>

            <p className="mt-2 font-poppins text-sm text-gray-400">
              Track and manage all your Lahori Darbar orders.
            </p>
          </div>

          <Link
            to="/menu"
            className="
              inline-flex
              w-fit
              items-center
              gap-2
              rounded-xl
              bg-[#ed1c24]
              px-5
              py-3
              font-poppins
              text-xs
              font-extrabold
              text-white
              shadow-[0_8px_20px_rgba(237,28,36,0.18)]
              transition
              hover:bg-[#c91017]
            "
          >
            <ShoppingBag size={16} />
            Order Again
          </Link>

        </div>

        {/* =====================================================
            SUMMARY
        ====================================================== */}

        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                <Package size={18} />
              </div>

              <span className="font-poppins text-2xl font-black text-[#171717]">
                {orders.length}
              </span>
            </div>

            <p className="mt-4 font-poppins text-xs font-bold text-gray-700">
              Total Orders
            </p>

            <p className="mt-1 font-poppins text-[10px] text-gray-400">
              All your orders
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Clock3 size={18} />
              </div>

              <span className="font-poppins text-2xl font-black text-[#171717]">
                {activeOrders.length}
              </span>
            </div>

            <p className="mt-4 font-poppins text-xs font-bold text-gray-700">
              Active Orders
            </p>

            <p className="mt-1 font-poppins text-[10px] text-gray-400">
              Currently processing
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={18} />
              </div>

              <span className="font-poppins text-2xl font-black text-[#171717]">
                {deliveredOrders.length}
              </span>
            </div>

            <p className="mt-4 font-poppins text-xs font-bold text-gray-700">
              Delivered
            </p>

            <p className="mt-1 font-poppins text-[10px] text-gray-400">
              Successfully completed
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500">
                <XCircle size={18} />
              </div>

              <span className="font-poppins text-2xl font-black text-[#171717]">
                {cancelledOrders.length}
              </span>
            </div>

            <p className="mt-4 font-poppins text-xs font-bold text-gray-700">
              Cancelled
            </p>

            <p className="mt-1 font-poppins text-[10px] text-gray-400">
              Cancelled orders
            </p>
          </div>

        </div>

        {/* =====================================================
            ORDERS
        ====================================================== */}

        <div className="mt-8">

          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-poppins text-lg font-black text-[#171717]">
              Recent Orders
            </h2>

            <span className="font-poppins text-[10px] font-semibold text-gray-400">
              {orders.length} orders
            </span>
          </div>

          <div className="space-y-4">

            {orders.map((order) => {
              const status = getStatusConfig(order.status);
              const StatusIcon = status.icon;

              return (
                <article
                  key={order.id}
                  className="
                    overflow-hidden
                    rounded-[24px]
                    border
                    border-gray-100
                    bg-white
                    shadow-[0_8px_30px_rgba(0,0,0,0.035)]
                    transition
                    hover:shadow-[0_14px_40px_rgba(0,0,0,0.07)]
                  "
                >

                  {/* Order Header */}
                  <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">

                    <div className="flex items-center gap-3">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                        <Package size={19} />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-poppins text-sm font-black text-[#171717]">
                            #{order.id}
                          </h3>

                          <span
                            className={`
                              inline-flex
                              items-center
                              gap-1.5
                              rounded-full
                              px-2.5
                              py-1
                              font-poppins
                              text-[9px]
                              font-black
                              ${status.bg}
                              ${status.text}
                            `}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                            />

                            {order.status}
                          </span>
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[10px] text-gray-400">

                          <span className="flex items-center gap-1">
                            <CalendarDays size={12} />
                            {order.date}
                          </span>

                          <span className="h-3 w-px bg-gray-200" />

                          <span>{order.time}</span>

                        </div>
                      </div>

                    </div>

                    <div className="flex items-center gap-2">

                      <StatusIcon
                        size={16}
                        className={status.text}
                      />

                      <span className={`font-poppins text-xs font-bold ${status.text}`}>
                        {order.status}
                      </span>

                    </div>

                  </div>

                  {/* Order Body */}
                  <div className="p-5 sm:px-6">

                    <div className="grid gap-5 lg:grid-cols-[1fr_auto]">

                      {/* Items */}
                      <div>

                        <p className="mb-3 font-poppins text-[10px] font-black uppercase tracking-[0.12em] text-gray-400">
                          Items
                        </p>

                        <div className="space-y-3">

                          {order.items.map((item, index) => (
                            <div
                              key={`${item.name}-${index}`}
                              className="flex items-center justify-between gap-4"
                            >

                              <div className="flex min-w-0 items-center gap-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-50 font-poppins text-[10px] font-black text-gray-500">
                                  ×{item.quantity}
                                </div>

                                <p className="truncate font-poppins text-xs font-bold text-gray-700">
                                  {item.name}
                                </p>

                              </div>

                              <span className="shrink-0 font-poppins text-xs font-bold text-gray-800">
                                Rs.{" "}
                                {(
                                  item.price * item.quantity
                                ).toLocaleString("en-PK")}
                              </span>

                            </div>
                          ))}

                        </div>

                      </div>

                      {/* Order Total */}
                      <div className="rounded-2xl bg-[#fafafa] p-4 lg:min-w-[220px]">

                        <div className="flex justify-between">
                          <span className="font-poppins text-[10px] text-gray-400">
                            Subtotal
                          </span>

                          <span className="font-poppins text-[10px] font-bold text-gray-700">
                            Rs.{" "}
                            {order.subtotal.toLocaleString(
                              "en-PK"
                            )}
                          </span>
                        </div>

                        <div className="mt-2 flex justify-between">
                          <span className="font-poppins text-[10px] text-gray-400">
                            Delivery
                          </span>

                          <span className="font-poppins text-[10px] font-bold text-gray-700">
                            Rs.{" "}
                            {order.delivery.toLocaleString(
                              "en-PK"
                            )}
                          </span>
                        </div>

                        <div className="my-3 h-px bg-gray-200" />

                        <div className="flex items-center justify-between">
                          <span className="font-poppins text-xs font-black text-gray-800">
                            Total
                          </span>

                          <span className="font-poppins text-base font-black text-[#ed1c24]">
                            Rs.{" "}
                            {order.total.toLocaleString(
                              "en-PK"
                            )}
                          </span>
                        </div>

                      </div>

                    </div>

                    {/* Address + Action */}
                    <div className="mt-5 flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">

                      <div className="flex min-w-0 items-center gap-2">

                        <MapPin
                          size={14}
                          className="shrink-0 text-gray-400"
                        />

                        <span className="truncate font-poppins text-[10px] text-gray-400">
                          {order.address}
                        </span>

                      </div>

                      <Link
                        to={`/profile/orders/${order.id}`}
                        state={{ order }}
                        className="
                          inline-flex
                          items-center
                          justify-center
                          gap-2
                          rounded-xl
                          border
                          border-gray-200
                          px-4
                          py-2.5
                          font-poppins
                          text-[10px]
                          font-extrabold
                          text-gray-700
                          transition
                          hover:border-[#ed1c24]
                          hover:bg-[#fff5f5]
                          hover:text-[#ed1c24]
                        "
                      >
                        View Details
                        <ArrowRight size={14} />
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