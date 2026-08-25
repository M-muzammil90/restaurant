// ─── Deals.jsx ────────────────────────────────────────────────────────────────

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Clock,
  Flame,
  Gift,
  ShoppingCart,
  Star,
  Tag,
  Users,
  Utensils,
  Truck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Container from "../../components/common/Container";
import { useCart } from "../../context/CartContext";

import {
  dealsHero,
  featuredDeal,
  dealCategories,
  deals,
  dealBenefits,
  dealsCTA,
} from "../../data/dealsData";

/* ============================================================
   DESIGN SYSTEM — shared with Reservation.jsx so the site reads
   as one brand, not a page-by-page patchwork.

   Display face: "Fraunces" (serif) for headlines/big numerals.
   UI face: Poppins for labels, body, buttons — unchanged.
   Add once to index.html <head> if not already present:

   <link rel="preconnect" href="https://fonts.googleapis.com">
   <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700;9..144,900&display=swap" rel="stylesheet">

   Signature element: the jali (pierced-lattice) motif from the
   reservation page reappears here on dark panels — the hero and
   the brand banner — so the two pages feel like one restaurant.
============================================================ */

const display = { fontFamily: "'Poppins', sans-serif",};

const JaliPattern = ({ id, stroke = "#ffffff", opacity = 0.1 }) => (
  <svg width="0" height="0" className="absolute">
    <defs>
      <pattern id={id} width="46" height="46" patternUnits="userSpaceOnUse">
        <g fill="none" stroke={stroke} strokeWidth="1.1" opacity={opacity}>
          <path d="M23 0 L46 23 L23 46 L0 23 Z" />
          <circle cx="23" cy="23" r="9" />
          <path d="M23 4 L42 23 L23 42 L4 23 Z" />
        </g>
      </pattern>
    </defs>
  </svg>
);

const JaliFill = ({ patternId }) => (
  <svg className="pointer-events-none absolute inset-0 h-full w-full">
    <rect width="100%" height="100%" fill={`url(#${patternId})`} />
  </svg>
);

const JaliRule = () => (
  <div className="flex items-center gap-3" aria-hidden="true">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#e7ddc9] to-transparent" />
    <svg width="18" height="18" viewBox="0 0 46 46" className="shrink-0 text-[#c8922a]">
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M23 2 L44 23 L23 44 L2 23 Z" />
        <circle cx="23" cy="23" r="7" />
      </g>
    </svg>
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#e7ddc9] to-transparent" />
  </div>
);

const Eyebrow = ({ children, className = "" }) => (
  <span
    className={`font-poppins text-[10px] font-black uppercase tracking-[0.2em] text-[#ed1c24] ${className}`}
  >
    {children}
  </span>
);

const Deals = () => {
  const { addToCart } = useCart();

  const [activeCategory, setActiveCategory] = useState("all");
  const [addedId, setAddedId] = useState(null);

  const filteredDeals = useMemo(() => {
    if (activeCategory === "all") return deals;
    return deals.filter((deal) => deal.category === activeCategory);
  }, [activeCategory]);

  const handleAddToCart = (deal) => {
    addToCart({
      id: deal.id,
      name: deal.title,
      price: deal.price,
      image: deal.image,
      category: "Deal",
    });

    setAddedId(deal.id);
    setTimeout(() => setAddedId(null), 1600);
  };

  return (
    <main className="min-h-screen bg-[#fdf7ef] font-poppins">
      {/* =====================================================================
          HERO — jali lattice as quiet texture on the dark panel, echoing
          the reservation page so both feel like the same restaurant.
      ====================================================================== */}

      <section className="relative overflow-hidden bg-[#171717] pt-28 lg:pt-32">
        <JaliPattern id="jali-deals-hero" stroke="#ffffff" opacity={0.09} />
        <JaliFill patternId="jali-deals-hero" />

        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#ed1c24]/20 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#c8922a]/10 blur-3xl" />

        <Container>
          <div className="relative grid min-h-[600px] items-center gap-12 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
            {/* LEFT CONTENT */}
            <div className="relative z-10">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md">
                <Flame size={14} className="text-[#c8922a]" />
                <span className="font-poppins text-[10px] font-black uppercase tracking-[0.18em] text-white/75">
                  {dealsHero.eyebrow}
                </span>
              </div>

              <h1
                style={display}
                className="max-w-xl text-5xl font-semibold leading-[1.04] text-white sm:text-6xl lg:text-7xl"
              >
                {dealsHero.title}
                <br />
                <span className="text-[#ed1c24]">{dealsHero.highlight}</span>
              </h1>

              <p className="mt-6 max-w-lg font-poppins text-sm leading-7 text-white/50 sm:text-base">
                {dealsHero.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#deals"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#ed1c24] px-6 py-3.5 font-poppins text-xs font-extrabold text-white shadow-[0_10px_30px_rgba(237,28,36,0.25)] transition hover:bg-[#c91017] active:scale-[0.98]"
                >
                  {dealsHero.primaryButton}
                  <ArrowRight size={15} />
                </a>

                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 font-poppins text-xs font-bold text-white transition hover:bg-white/10"
                >
                  {dealsHero.secondaryButton}
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-semibold text-white/45">
                <span className="flex items-center gap-2">
                  <Check size={13} className="text-[#c8922a]" />
                  Freshly Prepared
                </span>
                <span className="flex items-center gap-2">
                  <Check size={13} className="text-[#c8922a]" />
                  Best Value
                </span>
                <span className="flex items-center gap-2">
                  <Check size={13} className="text-[#c8922a]" />
                  Fast Delivery
                </span>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative">
              <div className="absolute -inset-5 rounded-[40px] bg-[#ed1c24]/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-2 shadow-2xl">
                <div className="relative overflow-hidden rounded-[26px]">
                  <img
                    src={dealsHero.image}
                    alt="Lahori Darbar food deals"
                    className="h-[390px] w-full object-cover sm:h-[470px]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10" />

                  <div className="absolute right-5 top-5 flex h-20 w-20 rotate-6 flex-col items-center justify-center rounded-full bg-[#c8922a] text-[#171717] shadow-xl">
                    <span style={display} className="text-xl font-semibold leading-none">
                      35%
                    </span>
                    <span className="mt-1 text-[8px] font-black uppercase">Save Today</span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <span className="font-poppins text-[9px] font-bold uppercase tracking-[0.15em] text-[#c8922a]">
                          Limited Time
                        </span>
                        <h2 style={display} className="mt-1 text-xl font-semibold text-white">
                          Special Deals
                        </h2>
                      </div>

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md">
                        <Gift size={20} className="text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          BENEFITS STRIP
      ====================================================================== */}

      <section className="border-b border-[#efe5d3] bg-white">
        <Container>
          <div className="grid divide-y divide-[#f1e9d9] py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {dealBenefits.map((item) => (
              <div key={item.number} className="flex gap-4 px-5 py-5 first:pl-0 last:pr-0">
                <span style={display} className="text-lg font-semibold leading-none text-[#ed1c24]">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-poppins text-xs font-black text-[#171717]">{item.title}</h3>
                  <p className="mt-1 font-poppins text-[10px] leading-4 text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
          FEATURED DEAL
      ====================================================================== */}

      <section className="bg-[#fdf7ef] py-16 sm:py-20">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <Eyebrow>Deal of the Week</Eyebrow>
              <h2 style={display} className="mt-2 text-3xl font-semibold text-[#171717] sm:text-4xl">
                Feast without compromise.
              </h2>
              <p className="mt-2 max-w-xl font-poppins text-sm text-gray-400">
                Our most loved combination, packed with flavour and made for
                sharing.
              </p>
            </div>

            <span className="hidden rounded-full bg-[#fff1f1] px-4 py-2 font-poppins text-[9px] font-black uppercase text-[#ed1c24] sm:block">
              Limited Offer
            </span>
          </div>

          <div className="relative overflow-hidden rounded-[32px] bg-[#171717] shadow-[0_20px_60px_rgba(23,23,23,0.15)]">
            <JaliPattern id="jali-featured" stroke="#ffffff" opacity={0.06} />
            <JaliFill patternId="jali-featured" />

            <div className="relative grid lg:grid-cols-[0.9fr_1.1fr]">
              {/* IMAGE */}
              <div className="relative min-h-[340px]">
                <img
                  src={featuredDeal.image}
                  alt={featuredDeal.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/75" />

                <div className="absolute left-5 top-5 rounded-full bg-[#ed1c24] px-4 py-2 font-poppins text-[9px] font-black text-white shadow-lg">
                  {featuredDeal.badge}
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-7 sm:p-10 lg:p-12">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={15} className="fill-[#c8922a] text-[#c8922a]" />
                  ))}
                  <span className="ml-2 font-poppins text-[10px] font-bold text-white/40">
                    Customer Favourite
                  </span>
                </div>

                <h3 style={display} className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                  {featuredDeal.title}
                </h3>

                <p className="mt-3 max-w-xl font-poppins text-sm leading-6 text-white/45">
                  {featuredDeal.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {featuredDeal.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-poppins text-[9px] font-semibold text-white/65"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-end justify-between gap-5">
                  <div>
                    <span className="font-poppins text-xs text-white/30 line-through">
                      Rs. {featuredDeal.oldPrice.toLocaleString("en-PK")}
                    </span>

                    <div className="mt-1 flex items-center gap-3">
                      <span style={display} className="text-3xl font-semibold text-white">
                        Rs. {featuredDeal.price.toLocaleString("en-PK")}
                      </span>

                      <span className="rounded-full bg-[#c8922a] px-2.5 py-1 font-poppins text-[9px] font-black text-[#171717]">
                        {featuredDeal.discount}
                      </span>
                    </div>

                    <span className="mt-1 flex items-center gap-1 font-poppins text-[9px] text-white/30">
                      <Users size={11} />
                      {featuredDeal.serves}
                    </span>
                  </div>

                  <Link
                    to="/menu"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#ed1c24] px-5 py-3.5 font-poppins text-xs font-extrabold text-white transition hover:bg-[#c91017]"
                  >
                    Order Feast
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          DEALS SECTION
      ====================================================================== */}

      <section id="deals" className="border-t border-[#efe5d3] bg-white py-16 sm:py-20">
        <Container>
          {/* HEADER */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#ed1c24]" />
                <Eyebrow className="tracking-[0.18em]">More Offers</Eyebrow>
              </div>

              <h2 style={display} className="mt-2 text-3xl font-semibold text-[#171717] sm:text-4xl">
                Pick your perfect deal.
              </h2>

              <p className="mt-2 max-w-xl font-poppins text-sm leading-6 text-gray-400">
                From solo meals to family feasts, there is something
                delicious for everyone.
              </p>
            </div>

            {/* FILTERS */}
            <div className="flex flex-wrap gap-2">
              {dealCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-xl px-4 py-2.5 font-poppins text-[10px] font-bold transition ${
                    activeCategory === category.id
                      ? "bg-[#ed1c24] text-white shadow-[0_7px_18px_rgba(237,28,36,0.18)]"
                      : "border border-[#efe5d3] bg-[#fdf7ef] text-gray-500 hover:bg-[#fff5f5] hover:text-[#ed1c24]"
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* CARDS */}
         <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
  {filteredDeals.map((deal) => {
    const isAdded = addedId === deal.id;

    return (
      <article
        key={deal.id}
        className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
      >
        {/* COMPACT IMAGE SECTION */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-100">
          <img
            src={deal.image}
            alt={deal.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          {/* Top Badges */}
          <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5">
            {deal.badge && (
              <span className="rounded-full bg-red-600 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow">
                {deal.badge}
              </span>
            )}
          </div>

          <div className="absolute right-2.5 top-2.5 flex h-9 w-9 flex-col items-center justify-center rounded-full bg-amber-500 font-bold text-stone-900 shadow">
            <span className="text-[7px] font-black uppercase leading-none">Save</span>
            <span className="text-[10px] font-extrabold leading-none">{deal.discount}</span>
          </div>

          {/* Bottom Image Badges */}
          <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[10px]">
            <div className="flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 font-medium text-white backdrop-blur-sm">
              <Star size={10} className="fill-amber-400 text-amber-400" />
              <span className="font-bold">{deal.rating}</span>
              <span className="text-stone-300">({deal.reviews})</span>
            </div>

            <div className="flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 font-semibold text-stone-800 backdrop-blur-sm">
              <Users size={10} className="text-red-600" />
              <span>{deal.serves}</span>
            </div>
          </div>
        </div>

        {/* COMPACT CONTENT SECTION */}
        <div className="flex flex-1 flex-col justify-between p-3.5">
          <div>
            {/* Title & Sparkles */}
            <div className="flex items-center justify-between gap-2">
              <h3 className="line-clamp-1 text-sm font-bold text-stone-900">
                {deal.title}
              </h3>
              <Sparkles size={14} className="shrink-0 text-amber-500" />
            </div>

            {/* Single Line Description */}
            <p className="mt-0.5 line-clamp-1 text-xs text-stone-500">
              {deal.description}
            </p>

            {/* Item Chips */}
            <div className="mt-2 flex flex-wrap gap-1">
              {deal.items.slice(0, 3).map((item) => (
                <span
                  key={item}
                  className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium text-stone-600"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Compact Price & Action Footer */}
          <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-2.5">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-extrabold text-red-600">
                Rs. {deal.price.toLocaleString("en-PK")}
              </span>
              {deal.oldPrice && (
                <span className="text-[10px] text-stone-400 line-through">
                  Rs. {deal.oldPrice.toLocaleString("en-PK")}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleAddToCart(deal)}
              className={`flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-bold transition-all active:scale-95 ${
                isAdded
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-red-600 text-white shadow-sm hover:bg-red-700"
              }`}
            >
              {isAdded ? (
                <>
                  <Check size={13} />
                  Added
                </>
              ) : (
                <>
                  <ShoppingCart size={13} />
                  Add
                </>
              )}
            </button>
          </div>
        </div>
      </article>
    );
  })}
</div>

          {/* EMPTY FILTER */}
          {filteredDeals.length === 0 && (
            <div className="mt-10 rounded-[24px] border border-[#efe5d3] bg-[#fdf7ef] px-6 py-14 text-center">
              <Tag size={28} className="mx-auto text-gray-300" />
              <h3 style={display} className="mt-4 text-lg font-semibold text-[#171717]">
                No deals found
              </h3>
              <p className="mt-2 font-poppins text-xs text-gray-400">
                Try another category to discover more offers.
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* =====================================================================
          BRAND GALLERY
      ====================================================================== */}

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="mb-10 text-center">
            <Eyebrow className="tracking-[0.2em]">Our Kitchen</Eyebrow>
            <h2 style={display} className="mt-2 text-3xl font-semibold text-[#171717] sm:text-4xl">
              Made with passion, served with pride.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl font-poppins text-sm leading-6 text-gray-400">
              A glimpse into the flavours and moments that define the Lahori
              Darbar experience.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            <div className="group relative col-span-2 row-span-2 overflow-hidden rounded-[24px] bg-gray-100">
              <img
                src="https://kababjeesfriedchicken.com/_next/image?url=https%3A%2F%2Fassets.indolj.io%2Fupload%2F1783068770-733890143_1691886922085672_8967303396653740944_n.webp%3Fq%3D10&w=640&q=75"
                alt="Signature Biryani"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ed1c24] px-3 py-1.5 font-poppins text-[8px] font-black uppercase tracking-wide text-white shadow-lg">
                  <Flame size={10} />
                  Signature Dish
                </span>
                <h3 style={display} className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                  Authentic Lahori Biryani
                </h3>
              </div>
            </div>

            <div className="group relative aspect-square overflow-hidden rounded-[20px] bg-gray-100">
              <img
                src="https://kababjeesfriedchicken.com/_next/image?url=https%3A%2F%2Fassets.indolj.io%2Fupload%2F1786519245-natta.webp%3Fq%3D10&w=640&q=75"
                alt="Grilled Kebabs"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
            </div>

            <div className="group relative aspect-square overflow-hidden rounded-[20px] bg-gray-100">
              <img
                src="https://kababjeesfriedchicken.com/_next/image?url=https%3A%2F%2Fassets.indolj.io%2Fupload%2F1752444197-513943173_2591649091183910_4391925403956116986_n.webp%3Fq%3D10&w=640&q=75"
                alt="Rich Curry"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
            </div>

            <div className="group relative aspect-square overflow-hidden rounded-[20px] bg-gray-100">
              <img
                src="https://kababjeesfriedchicken.com/_next/image?url=https%3A%2F%2Fassets.indolj.io%2Fupload%2F1775905536-2-Pc-Meal-deal.webp%3Fq%3D10&w=640&q=75"
                alt="Fresh Naan"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
            </div>

            <div className="group relative aspect-square overflow-hidden rounded-[20px] bg-gray-100">
              <img
                src="https://kababjeesfriedchicken.com/_next/image?url=https%3A%2F%2Fassets.indolj.io%2Fupload%2F1775905410-2-pc-combo.webp%3Fq%3D10&w=640&q=75"
                alt="Fresh Spices"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          WHY OUR DEALS
      ====================================================================== */}

      <section className="bg-[#fdf7ef] py-16 sm:py-20">
        <Container>
          <div className="mb-10 text-center">
            <Eyebrow className="tracking-[0.2em]">Why Choose Our Deals</Eyebrow>
            <h2 style={display} className="mt-2 text-3xl font-semibold text-[#171717] sm:text-4xl">
              More food. More value. No compromise.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl font-poppins text-sm leading-6 text-gray-400">
              Every deal is carefully created to give you authentic flavours,
              generous portions and better value with every order.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="group rounded-[24px] border border-[#efe5d3] bg-white p-6 shadow-[0_8px_30px_rgba(23,23,23,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(23,23,23,0.08)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff1f1] text-[#ed1c24] transition group-hover:scale-105">
                <Utensils size={21} />
              </div>
              <h3 className="mt-5 font-poppins text-sm font-black text-[#171717]">
                Authentic Flavours
              </h3>
              <p className="mt-2 font-poppins text-[10px] leading-5 text-gray-400">
                Traditional Pakistani recipes prepared with rich spices and
                fresh ingredients.
              </p>
              <div className="mt-5 h-1 w-8 rounded-full bg-[#ed1c24]" />
            </div>

            <div className="group rounded-[24px] border border-[#efe5d3] bg-white p-6 shadow-[0_8px_30px_rgba(23,23,23,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(23,23,23,0.08)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff8e8] text-[#c8922a] transition group-hover:scale-105">
                <Tag size={21} />
              </div>
              <h3 className="mt-5 font-poppins text-sm font-black text-[#171717]">Better Value</h3>
              <p className="mt-2 font-poppins text-[10px] leading-5 text-gray-400">
                Carefully bundled meals that give you more food for your
                money.
              </p>
              <div className="mt-5 h-1 w-8 rounded-full bg-[#c8922a]" />
            </div>

            <div className="group rounded-[24px] border border-[#efe5d3] bg-white p-6 shadow-[0_8px_30px_rgba(23,23,23,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(23,23,23,0.08)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition group-hover:scale-105">
                <Clock size={21} />
              </div>
              <h3 className="mt-5 font-poppins text-sm font-black text-[#171717]">
                Freshly Prepared
              </h3>
              <p className="mt-2 font-poppins text-[10px] leading-5 text-gray-400">
                Your food is prepared fresh after you place your order for
                the best possible taste.
              </p>
              <div className="mt-5 h-1 w-8 rounded-full bg-emerald-500" />
            </div>

            <div className="group rounded-[24px] border border-[#efe5d3] bg-white p-6 shadow-[0_8px_30px_rgba(23,23,23,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(23,23,23,0.08)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:scale-105">
                <ShoppingCart size={21} />
              </div>
              <h3 className="mt-5 font-poppins text-sm font-black text-[#171717]">Easy Ordering</h3>
              <p className="mt-2 font-poppins text-[10px] leading-5 text-gray-400">
                Pick your favourite deal, add it to your cart and enjoy a
                smooth ordering experience.
              </p>
              <div className="mt-5 h-1 w-8 rounded-full bg-blue-500" />
            </div>
          </div>

          {/* BRAND BANNER */}
          <div className="relative mt-8 overflow-hidden rounded-[30px] bg-[#171717] px-6 py-8 sm:px-10 sm:py-10">
            <JaliPattern id="jali-banner" stroke="#ffffff" opacity={0.08} />
            <JaliFill patternId="jali-banner" />

            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ed1c24] text-white">
                    <Flame size={14} />
                  </span>
                  <span className="font-poppins text-[9px] font-black uppercase tracking-[0.2em] text-[#c8922a]">
                    Lahori Darbar Specials
                  </span>
                </div>

                <h3 style={display} className="mt-3 max-w-2xl text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  Your favourite food,
                  <span className="text-[#ed1c24]"> better value.</span>
                </h3>

                <p className="mt-3 max-w-xl font-poppins text-xs leading-6 text-white/45">
                  From quick solo meals to generous family feasts, our
                  special deals are made for every appetite.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                  <span style={display} className="block text-xl font-semibold text-white">
                    35%
                  </span>
                  <span className="font-poppins text-[8px] font-bold uppercase tracking-wider text-white/35">
                    Max Saving
                  </span>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                  <span style={display} className="block text-xl font-semibold text-white">
                    4.8★
                  </span>
                  <span className="font-poppins text-[8px] font-bold uppercase tracking-wider text-white/35">
                    Customer Rating
                  </span>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                  <span style={display} className="block text-xl font-semibold text-white">
                    Fresh
                  </span>
                  <span className="font-poppins text-[8px] font-bold uppercase tracking-wider text-white/35">
                    Every Order
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          TRUST / SERVICE SECTION
      ====================================================================== */}

      <section className="bg-white py-16">
        <Container>
          <JaliRule />

          <div className="mt-6 grid overflow-hidden rounded-[30px] border border-[#efe5d3] bg-[#fdf7ef] md:grid-cols-3">
            <div className="flex items-center gap-4 border-b border-[#f1e9d9] p-6 md:border-b-0 md:border-r">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                <Truck size={19} />
              </div>
              <div>
                <h3 className="font-poppins text-xs font-black text-[#171717]">Fast Delivery</h3>
                <p className="mt-1 font-poppins text-[9px] leading-4 text-gray-400">
                  Hot food delivered to your doorstep.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-b border-[#f1e9d9] p-6 md:border-b-0 md:border-r">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff8e8] text-[#c8922a]">
                <ShieldCheck size={19} />
              </div>
              <div>
                <h3 className="font-poppins text-xs font-black text-[#171717]">Quality Assured</h3>
                <p className="mt-1 font-poppins text-[9px] leading-4 text-gray-400">
                  Fresh ingredients and trusted preparation.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Sparkles size={19} />
              </div>
              <div>
                <h3 className="font-poppins text-xs font-black text-[#171717]">Made With Care</h3>
                <p className="mt-1 font-poppins text-[9px] leading-4 text-gray-400">
                  Every order prepared with attention to detail.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          FINAL CTA
      ====================================================================== */}

      <section className="bg-white pb-20">
        <Container>
          <div className="relative overflow-hidden rounded-[30px] border border-[#efe5d3] bg-[#fdf7ef] px-7 py-12 text-center sm:px-12">
            <div className="absolute -left-16 -top-20 h-44 w-44 rounded-full bg-[#ed1c24]/5 blur-3xl" />
            <div className="absolute -bottom-20 -right-16 h-44 w-44 rounded-full bg-[#c8922a]/10 blur-3xl" />

            <div className="relative">
              <Clock size={22} className="mx-auto text-[#ed1c24]" />

              <span className="mt-4 block font-poppins text-[9px] font-black uppercase tracking-[0.18em] text-[#ed1c24]">
                {dealsCTA.eyebrow}
              </span>

              <h2 style={display} className="mt-2 text-2xl font-semibold text-[#171717] sm:text-3xl">
                {dealsCTA.title}
              </h2>

              <p className="mx-auto mt-3 max-w-xl font-poppins text-xs leading-6 text-gray-400">
                {dealsCTA.description}
              </p>

              <Link
                to="/menu"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#ed1c24] px-6 py-3.5 font-poppins text-xs font-extrabold text-white shadow-[0_10px_24px_rgba(237,28,36,0.18)] transition hover:bg-[#c91017] active:scale-[0.98]"
              >
                {dealsCTA.button}
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default Deals;