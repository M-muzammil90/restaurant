// src/components/menu/MenuDealsBanner.jsx
import Container from "../common/Container";
import { Flame, Sparkles } from "lucide-react";

const MenuDealsBanner = () => {
  return (
    <div className="bg-[#ed1c24] text-white py-3 shadow-inner">
      <Container>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs sm:text-sm font-poppins">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 animate-pulse">
              <Flame size={14} className="text-yellow-300" />
            </span>
            <span className="font-bold">Weekend Special:</span> Get 20% OFF on all Family Combos using code <span className="underline decoration-yellow-300 font-extrabold tracking-wider">FOODIE20</span>
          </div>
          <span className="hidden md:inline-flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full text-[11px] font-semibold">
            <Sparkles size={12} className="text-yellow-300" /> Free Delivery above Rs. 1500
          </span>
        </div>
      </Container>
    </div>
  );
};

export default MenuDealsBanner;