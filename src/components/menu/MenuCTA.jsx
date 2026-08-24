// src/components/menu/MenuCTA.jsx

import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock,
  Flame,
  ShoppingBag,
  Star,
} from "lucide-react";
import Container from "../common/Container";

const MenuCTA = () => {
  return (
    <section className="bg-[#fffaf7] py-8 font-[Poppins] sm:py-12">
      <Container>
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#ed1c24] to-[#b81219] px-6 py-8 shadow-[0_20px_50px_rgba(237,28,36,0.22)] sm:px-10 sm:py-10 lg:rounded-[36px] lg:px-14 lg:py-12">
          
          {/* Decorative Glowing Background Shapes */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 right-0 h-64 w-64 rounded-full bg-black/20 blur-3xl" />
            <div className="absolute right-1/4 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-white/5 blur-2xl" />
          </div>

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">

            {/* LEFT CONTENT (7 Columns) */}
            <div className="lg:col-span-7 flex flex-col items-start">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 backdrop-blur-md mb-4 shadow-sm border border-white/10">
                <Flame size={14} className="fill-white text-white animate-pulse" />
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-white">
                  Hungry? We've Got You
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.12]">
                Your next <span className="text-[#ffe08a] drop-shadow-sm">favorite<br/> meal</span> is waiting.
              </h2>

              {/* Description */}
              <p className="mt-3.5 max-w-lg text-xs leading-relaxed text-white/90 sm:text-sm">
                Fresh ingredients, bold flavors, and delicious meals prepared just the way you love them. Order now and satisfy your cravings instantly!
              </p>

              {/* Special Offer Row */}
              <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-white/20 bg-black/20 px-4 py-3 backdrop-blur-md shadow-inner">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ffe08a] text-xs font-black text-[#8f1111] shadow">
                  20%
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wider text-white/60">
                    Exclusive Discount
                  </p>
                  <p className="text-xs font-extrabold text-white">
                    Get up to 20% off on your first order
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/menu"
                  className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-2xl bg-white px-7 text-xs font-extrabold text-[#ed1c24] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#fff5f5] hover:shadow-xl active:scale-95 sm:text-sm"
                >
                  <ShoppingBag size={16} />
                  <span>Order Now</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/deals"
                  className="inline-flex h-12 items-center justify-center rounded-2xl border border-white/30 bg-white/5 px-7 text-xs font-bold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/15 active:scale-95 sm:text-sm"
                >
                  Explore Deals
                </Link>
              </div>

            </div>

            {/* RIGHT IMAGE SHOWCASE (5 Columns) */}
            <div className="lg:col-span-5 relative flex justify-center items-center">
              
              <div className="relative w-full max-w-[300px] sm:max-w-[340px]">
                
                {/* Main Image Frame (Border Removed completely) */}
                <div className="group relative overflow-hidden rounded-[28px] shadow-2xl aspect-square bg-black/10">
                  <img
                    src="https://kababjeesfriedchicken.com/_next/image?url=https%3A%2F%2Fassets.indolj.io%2Fupload%2F1775916410-chickncrunchburger.webp%3Fq%3D10&w=640&q=75"
                    alt="Delicious Burger"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>

                {/* Rating Badge (Top Left Floating) */}
                <div className="absolute -top-3.5 -left-3.5 flex items-center gap-2.5 rounded-2xl bg-white/95 px-3.5 py-2 shadow-xl backdrop-blur-md border border-gray-100">
                  <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#fff5d5]">
                    <Star size={13} className="fill-[#f2b705] text-[#f2b705]" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-gray-900 leading-tight">4.9 / 5</p>
                    <p className="text-[8px] font-semibold text-gray-500">Customer Rating</p>
                  </div>
                </div>

                {/* Delivery Time Badge (Bottom Right Floating) */}
                <div className="absolute -bottom-3.5 -right-3.5 flex items-center gap-2.5 rounded-2xl bg-gray-900/95 px-4 py-2.5 shadow-xl backdrop-blur-md border border-white/10">
                  <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#ed1c24]">
                    <Clock size={13} className="text-white" />
                  </div>
                  <div>
                    <p className="text-[8px] font-bold uppercase tracking-wider text-white/50 leading-tight">Delivery</p>
                    <p className="text-xs font-extrabold text-white">25–35 Mins</p>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
};

export default MenuCTA;