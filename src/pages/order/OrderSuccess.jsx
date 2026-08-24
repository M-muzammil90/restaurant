import { Link, useLocation } from "react-router-dom";
import {
  CheckCircle2,
  ShoppingBag,
  ArrowRight,
  Clock3,
  MapPin,
  Phone,
} from "lucide-react";

import Container from "../../components/common/Container";

const OrderSuccess = () => {
  const location = useLocation();

  const order = location.state?.order;

  const orderId =
    order?.orderId ||
    `LD-${Math.floor(100000 + Math.random() * 900000)}`;

  const total = order?.grandTotal || 0;

  return (
    <main className="min-h-screen bg-[#fffaf7] py-10 sm:py-14 lg:py-20">
      <Container>
        <div className="mx-auto max-w-3xl">

          {/* Success Card */}
          <div className="overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-[0_20px_70px_rgba(0,0,0,0.07)]">

            {/* Top */}
            <div className="relative overflow-hidden bg-[#ed1c24] px-6 py-12 text-center sm:px-10">

              {/* Decorative circles */}
              <div className="absolute -left-20 -top-20 h-48 w-48 rounded-full border-[30px] border-white/10" />

              <div className="absolute -bottom-24 -right-20 h-56 w-56 rounded-full border-[35px] border-white/10" />

              {/* Icon */}
              <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-xl">
                <CheckCircle2
                  size={46}
                  className="text-[#ed1c24]"
                  strokeWidth={2.2}
                />
              </div>

              <h1 className="relative mt-6 font-poppins text-3xl font-black tracking-tight text-white sm:text-4xl">
                Order Confirmed!
              </h1>

              <p className="relative mx-auto mt-3 max-w-md font-poppins text-sm leading-6 text-white/80">
                Thank you for ordering from Lahori Darbar.
                Your delicious food is being prepared.
              </p>
            </div>

            {/* Content */}
            <div className="p-5 sm:p-8 lg:p-10">

              {/* Order Number */}
              <div className="rounded-2xl border border-gray-100 bg-[#fafafa] p-5 text-center">

                <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
                  Order Number
                </p>

                <p className="mt-2 font-poppins text-xl font-black text-[#171717]">
                  #{orderId}
                </p>

                <span className="mt-2 inline-flex rounded-full bg-emerald-50 px-3 py-1 font-poppins text-[9px] font-black text-emerald-600">
                  Confirmed
                </span>
              </div>

              {/* Order Info */}
              <div className="mt-5 grid gap-3 sm:grid-cols-3">

                {/* Delivery */}
                <div className="rounded-2xl border border-gray-100 p-4">
                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                      <Clock3 size={18} />
                    </div>

                    <div>
                      <p className="font-poppins text-[10px] font-black text-gray-900">
                        Delivery
                      </p>

                      <p className="mt-1 font-poppins text-[10px] text-gray-400">
                        25–35 minutes
                      </p>
                    </div>

                  </div>
                </div>

                {/* Location */}
                <div className="rounded-2xl border border-gray-100 p-4">
                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff7df] text-[#c99500]">
                      <MapPin size={18} />
                    </div>

                    <div>
                      <p className="font-poppins text-[10px] font-black text-gray-900">
                        Delivery
                      </p>

                      <p className="mt-1 font-poppins text-[10px] text-gray-400">
                        Your address
                      </p>
                    </div>

                  </div>
                </div>

                {/* Support */}
                <div className="rounded-2xl border border-gray-100 p-4">
                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <Phone size={18} />
                    </div>

                    <div>
                      <p className="font-poppins text-[10px] font-black text-gray-900">
                        Need Help?
                      </p>

                      <p className="mt-1 font-poppins text-[10px] text-gray-400">
                        111-666-111
                      </p>
                    </div>

                  </div>
                </div>

              </div>

              {/* Total */}
              <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#fff7f7] px-5 py-4">

                <div>
                  <p className="font-poppins text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Total Paid
                  </p>

                  <p className="mt-1 font-poppins text-xs font-semibold text-gray-600">
                    Thank you for your order
                  </p>
                </div>

                <span className="font-poppins text-xl font-black text-[#ed1c24]">
                  Rs. {Number(total).toLocaleString("en-PK")}
                </span>

              </div>

              {/* Message */}
              <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-5 text-center">

                <ShoppingBag
                  size={24}
                  className="mx-auto text-[#ed1c24]"
                />

                <h2 className="mt-3 font-poppins text-sm font-black text-[#171717]">
                  Your food is on the way!
                </h2>

                <p className="mx-auto mt-2 max-w-md font-poppins text-[11px] leading-5 text-gray-400">
                  We have received your order and our kitchen
                  team has started preparing it fresh for you.
                </p>

              </div>

              {/* Actions */}
              <div className="mt-7 grid gap-3 sm:grid-cols-2">

                <Link
                  to="/menu"
                  className="
                    flex
                    h-12
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border
                    border-gray-200
                    font-poppins
                    text-xs
                    font-bold
                    text-gray-700
                    transition
                    hover:border-[#ed1c24]
                    hover:bg-[#fff5f5]
                    hover:text-[#ed1c24]
                  "
                >
                  <ShoppingBag size={16} />
                  Continue Shopping
                </Link>

                <Link
                  to="/profile/orders"
                  className="
                    flex
                    h-12
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-[#ed1c24]
                    font-poppins
                    text-xs
                    font-extrabold
                    text-white
                    shadow-[0_8px_22px_rgba(237,28,36,0.2)]
                    transition
                    hover:bg-[#c91017]
                    hover:shadow-[0_12px_28px_rgba(237,28,36,0.25)]
                  "
                >
                  View My Orders
                  <ArrowRight size={16} />
                </Link>

              </div>

            </div>
          </div>

          {/* Bottom Note */}
          <p className="mt-6 text-center font-poppins text-[10px] text-gray-400">
            Thank you for choosing{" "}
            <span className="font-bold text-[#ed1c24]">
              Lahori Darbar
            </span>
            .
          </p>

        </div>
      </Container>
    </main>
  );
};

export default OrderSuccess;