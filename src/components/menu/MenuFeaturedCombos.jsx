// ─── MenuFeaturedCombos.jsx ──────────────────────────────────────────────────

import { ArrowRight, Flame, Star, Users } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../common/Container";

// ─────────────────────────────────────────────────────────────────────────────
// FEATURED COMBOS DATA
// ─────────────────────────────────────────────────────────────────────────────

const featuredCombos = [
  {
    id: 1,
    title: "Lahori Family Feast",
    description:
      "A generous family combination packed with authentic Lahori flavours and satisfying portions.",
    image:
      "https://kababjeesfriedchicken.com/_next/image?url=https%3A%2F%2Fassets.indolj.io%2Fupload%2F1775905536-2-Pc-Meal-deal.webp%3Fq%3D10&w=640&q=75",
    items: ["Chicken", "Fries", "Drinks"],
    price: 2499,
    oldPrice: 2999,
    rating: 4.9,
    serves: "3–4 People",
    badge: "Best Seller",
  },
  {
    id: 2,
    title: "BBQ Lovers Combo",
    description:
      "Smoky grilled favourites prepared fresh with signature spices for an unforgettable BBQ experience.",
    image:
      "https://kababjeesfriedchicken.com/_next/image?url=https%3A%2F%2Fassets.indolj.io%2Fupload%2F1786519245-natta.webp%3Fq%3D10&w=640&q=75",
    items: ["Seekh Kebab", "Tikka", "Naan"],
    price: 1899,
    oldPrice: 2199,
    rating: 4.8,
    serves: "2–3 People",
    badge: "Chef Special",
  },
  {
    id: 3,
    title: "Classic Chicken Deal",
    description:
      "Everything you need for a delicious and satisfying chicken meal, made fresh to order.",
    image:
      "https://kababjeesfriedchicken.com/_next/image?url=https%3A%2F%2Fassets.indolj.io%2Fupload%2F1775905410-2-pc-combo.webp%3Fq%3D10&w=640&q=75",
    items: ["Chicken", "Fries", "Drink"],
    price: 999,
    oldPrice: 1199,
    rating: 4.7,
    serves: "1–2 People",
    badge: "Popular",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

const MenuFeaturedCombos = () => {
  return (
    <section className="bg-[#fffaf7] py-12 sm:py-16">
      <Container>
        {/* SECTION HEADER */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ed1c24]" />
              <span className="font-poppins text-[10px] font-black uppercase tracking-[0.2em] text-[#ed1c24]">
                Hot Bundles
              </span>
            </div>

            <h2 className="mt-1.5 font-poppins text-2xl font-bold leading-tight tracking-tight text-[#171717] sm:text-3xl lg:text-4xl">
              Chef's Featured <span className="text-[#ed1c24]">Combos</span>
            </h2>

            <p className="mt-1.5 max-w-xl font-poppins text-xs leading-relaxed text-gray-500 sm:text-sm">
              Handcrafted deal bundles designed to give you maximum flavor & savings.
            </p>
          </div>

          <Link
            to="/deals"
            className="group inline-flex w-fit items-center gap-2 rounded-xl border border-[#eadfce] bg-white px-4 py-2.5 font-poppins text-[10px] font-bold text-[#171717] shadow-sm transition-all duration-300 hover:border-[#ed1c24] hover:text-[#ed1c24]"
          >
            Explore All Deals
            <ArrowRight
              size={13}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* COMBO GRID (1 Row 3 Cards on Large Screens) */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredCombos.map((combo) => {
            const discount = Math.round(
              ((combo.oldPrice - combo.price) / combo.oldPrice) * 100
            );

            return (
              <article
                key={combo.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#eadfce] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div>
                  {/* FOOD IMAGE CONTAINER */}
                  <div className="relative h-[190px] w-full overflow-hidden bg-[#f4eee5]">
                    <img
                      src={combo.image}
                      alt={combo.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {/* BADGES */}
                    <div className="absolute left-3.5 top-3.5 right-3.5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#ed1c24] px-2.5 py-1 font-poppins text-[9px] font-extrabold uppercase tracking-wide text-white shadow-md">
                        <Flame size={10} />
                        {combo.badge}
                      </span>

                      <span className="rounded-lg bg-black/60 px-2.5 py-1 font-poppins text-[10px] font-black text-amber-400 backdrop-blur-md">
                        {discount}% OFF
                      </span>
                    </div>

                    {/* RATING & SERVES OVERLAY */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                      <div className="flex items-center gap-1 rounded-md bg-black/40 px-2 py-0.5 backdrop-blur-md">
                        <Star size={11} className="fill-amber-400 text-amber-400" />
                        <span className="font-poppins text-[10px] font-bold">{combo.rating}</span>
                      </div>

                      <div className="flex items-center gap-1 rounded-md bg-black/40 px-2 py-0.5 backdrop-blur-md">
                        <Users size={10} className="text-amber-400" />
                        <span className="font-poppins text-[10px] font-semibold">{combo.serves}</span>
                      </div>
                    </div>
                  </div>

                  {/* CARD CONTENT */}
                  <div className="p-4 sm:p-5">
                    <h3 className="font-poppins text-lg font-bold leading-snug text-[#171717] transition-colors group-hover:text-[#ed1c24]">
                      {combo.title}
                    </h3>

                    <p className="mt-1.5 font-poppins text-xs leading-normal text-gray-500 line-clamp-2">
                      {combo.description}
                    </p>

                    {/* INCLUDED ITEMS */}
                    <div className="mt-3.5">
                      <span className="font-poppins text-[9px] font-black uppercase tracking-wider text-amber-700">
                        What's Included
                      </span>

                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {combo.items.map((item, index) => (
                          <span
                            key={item}
                            className={`rounded-md px-2 py-0.5 font-poppins text-[10px] font-semibold ${
                              index === 0
                                ? "bg-[#fff1f1] text-[#ed1c24]"
                                : "bg-[#f8f3eb] text-gray-600"
                            }`}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* PRICE & FOOTER CTA */}
                <div className="mx-4 sm:mx-5 mb-4 border-t border-[#f0e7d8] pt-3 flex items-center justify-between">
                  <div>
                    <span className="font-poppins text-[10px] text-gray-400 line-through block leading-none">
                      Rs. {combo.oldPrice.toLocaleString("en-PK")}
                    </span>

                    <div className="mt-0.5 flex items-baseline gap-1">
                      <span className="font-poppins text-xs font-bold text-[#ed1c24]">Rs.</span>
                      <span className="font-poppins text-xl font-black text-[#171717]">
                        {combo.price.toLocaleString("en-PK")}
                      </span>
                    </div>
                  </div>

                  <Link
                    to="/deals"
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#ed1c24] px-3.5 font-poppins text-[11px] font-bold text-white shadow-md transition-all duration-300 hover:bg-[#c91017] active:scale-95"
                  >
                    Order Now
                    <ArrowRight size={12} />
                  </Link>
                </div>

                {/* BOTTOM HOVER ACCENT */}
                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#ed1c24] transition-all duration-300 group-hover:w-full" />
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default MenuFeaturedCombos;