import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChefHat,
  Clock3,
  Flame,
  Heart,
  MapPin,
  Quote,
  Sparkles,
  Users,
  UtensilsCrossed,
  Wheat,
  Check,
} from "lucide-react";

import Container from "../../components/common/Container";

import {
  aboutHero,
  aboutStats,
  aboutStory,
  aboutValues,
  aboutExperience,
  aboutQuality,
  aboutCTA,
} from "../../data/aboutData";

/* =========================================================
   BRAND COLORS

   Primary Red  : #ed1c24
   Dark         : #171717
   Gold         : #f2b705
   Background   : #fffaf7
   White        : #ffffff
   Muted        : #6b7280
========================================================= */

/* =========================================================
   ARCH DEFINITION
========================================================= */

const ArchDefs = () => (
  <svg
    width="0"
    height="0"
    style={{ position: "absolute" }}
    aria-hidden="true"
  >
    <defs>
      <clipPath id="darbarArch" clipPathUnits="objectBoundingBox">
        <path
          d="
            M0,1
            L0,0.46
            C0,0.30 0.06,0.16 0.20,0.08
            C0.30,0.02 0.40,0.03 0.5,0
            C0.60,0.03 0.70,0.02 0.80,0.08
            C0.94,0.16 1,0.30 1,0.46
            L1,1 Z
          "
        />
      </clipPath>
    </defs>
  </svg>
);

/* =========================================================
   ARCH IMAGE
========================================================= */

const ArchFrame = ({
  src,
  alt,
  className = "",
  ringClass = "border-[#f2b705]/30",
}) => {
  return (
    <div className={`relative ${className}`}>
      <div
        className={`absolute -inset-3 rounded-t-[46%] border ${ringClass}`}
        aria-hidden="true"
      />

      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        style={{
          clipPath: "url(#darbarArch)",
        }}
      />
    </div>
  );
};

/* =========================================================
   JAALI BACKGROUND
========================================================= */

const Jaali = ({ className = "" }) => (
  <svg
    className={`pointer-events-none absolute inset-0 h-full w-full opacity-[0.045] ${className}`}
    aria-hidden="true"
  >
    <defs>
      <pattern
        id="jaali"
        width="46"
        height="46"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M23 2 L44 23 L23 44 L2 23 Z"
          fill="none"
          stroke="#f2b705"
          strokeWidth="1"
        />

        <circle
          cx="23"
          cy="23"
          r="4"
          fill="none"
          stroke="#f2b705"
          strokeWidth="1"
        />
      </pattern>
    </defs>

    <rect width="100%" height="100%" fill="url(#jaali)" />
  </svg>
);

/* =========================================================
   EYEBROW
========================================================= */

const Eyebrow = ({
  children,
  tone = "red",
}) => {
  const toneClass =
    tone === "gold"
      ? "text-[#f2b705]"
      : tone === "light"
      ? "text-white/60"
      : "text-[#ed1c24]";

  const dotClass =
    tone === "gold"
      ? "bg-[#f2b705]"
      : tone === "light"
      ? "bg-[#f2b705]"
      : "bg-[#ed1c24]";

  return (
    <div className="flex items-center gap-2.5">
      <span className={`h-[3px] w-6 ${dotClass}`} />

      <span
        className={`font-poppins text-[10px] font-bold uppercase tracking-[0.25em] ${toneClass}`}
      >
        {children}
      </span>
    </div>
  );
};

/* =========================================================
   ABOUT PAGE
========================================================= */

const About = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf7] font-poppins text-[#171717]">
      <ArchDefs />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#171717] pt-28 lg:pt-32">
        <Jaali />

        {/* Background glow */}

        <div className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-[#ed1c24]/20 blur-[120px]" />

        <div className="pointer-events-none absolute -right-32 bottom-0 h-[440px] w-[440px] rounded-full bg-[#f2b705]/10 blur-[120px]" />

        <Container>
          <div className="relative grid min-h-[640px] items-center gap-16 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">

            {/* LEFT */}

            <div className="relative z-10">
              <Eyebrow tone="light">
                {aboutHero.eyebrow}
              </Eyebrow>

              <h1 className="mt-6 max-w-2xl text-5xl font-black leading-[1.02] tracking-[-2px] text-white sm:text-6xl lg:text-[68px]">
                {aboutHero.title}

                <span className="mt-1 block text-[#ed1c24]">
                  {aboutHero.highlight}
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-sm leading-7 text-white/50 sm:text-[15px]">
                {aboutHero.description}
              </p>

              {/* Buttons */}

              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  to="/menu"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#ed1c24] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.1em] text-white shadow-[0_12px_35px_rgba(237,28,36,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#c91017]"
                >
                  {aboutHero.primaryButton}

                  <ArrowRight
                    size={14}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/reservation"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#f2b705]/30 bg-white/5 px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#f2b705] transition duration-300 hover:bg-[#f2b705]/10"
                >
                  {aboutHero.secondaryButton}
                </Link>
              </div>

              {/* Features */}

              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6">
                <div className="flex items-center gap-2 text-white/40">
                  <Flame
                    size={14}
                    className="text-[#f2b705]"
                  />

                  <span className="text-[10px] font-semibold uppercase tracking-wider">
                    Wood-Fired Tandoor
                  </span>
                </div>

                <div className="flex items-center gap-2 text-white/40">
                  <Wheat
                    size={14}
                    className="text-[#f2b705]"
                  />

                  <span className="text-[10px] font-semibold uppercase tracking-wider">
                    Fresh Ingredients
                  </span>
                </div>

                <div className="flex items-center gap-2 text-white/40">
                  <ChefHat
                    size={14}
                    className="text-[#ed1c24]"
                  />

                  <span className="text-[10px] font-semibold uppercase tracking-wider">
                    Expert Chefs
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}

            <div className="relative flex justify-center lg:justify-end">
              <div className="absolute -inset-8 rounded-full bg-[#ed1c24]/10 blur-3xl" />

              <ArchFrame
                src={aboutHero.image}
                alt="Lahori Darbar restaurant"
                className="relative aspect-[3/4] w-full max-w-[400px]"
              />

              {/* Floating Badge */}

              <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-xl border border-[#f2b705]/20 bg-[#171717]/95 px-5 py-3 shadow-2xl backdrop-blur-md">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ed1c24]/15">
                  <ChefHat
                    size={16}
                    className="text-[#f2b705]"
                  />
                </div>

                <div>
                  <p className="text-[8px] font-black uppercase tracking-wider text-[#f2b705]">
                    Since Day One
                  </p>

                  <p className="mt-0.5 text-[10px] font-bold text-white">
                    Cooked With Passion
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          STATS
      ===================================================== */}

      <section className="border-b border-gray-100 bg-white">
        <Container>
          <div className="grid divide-y divide-gray-100 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {aboutStats.map((stat) => (
              <div
                key={stat.label}
                className="px-1 py-9 sm:px-7"
              >
                <p className="text-4xl font-black tracking-tight text-[#ed1c24]">
                  {stat.value}
                </p>

                <h3 className="mt-2 text-xs font-black uppercase tracking-wide text-[#171717]">
                  {stat.label}
                </h3>

                <p className="mt-2 max-w-[210px] text-[11px] leading-5 text-gray-400">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================
          STORY
      ===================================================== */}

      <section className="bg-[#fffaf7] py-24 sm:py-28">
        <Container>
          <div className="grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">

            {/* IMAGE */}

            <div className="relative">
              <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-[#f2b705]/10 blur-3xl" />

              <ArchFrame
                src={aboutStory.image}
                alt="Traditional Pakistani cuisine"
                className="relative mx-auto aspect-[3/4] w-full max-w-[380px]"
                ringClass="border-[#ed1c24]/25"
              />

              {/* Image badge */}

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-xl border border-white/80 bg-white px-5 py-3 shadow-xl">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#fff1f1]">
                    <Heart
                      size={14}
                      className="fill-[#ed1c24] text-[#ed1c24]"
                    />
                  </span>

                  <div>
                    <p className="text-[9px] font-black text-[#171717]">
                      Made With Love
                    </p>

                    <p className="text-[8px] text-gray-400">
                      Inspired by Lahore
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CONTENT */}

            <div>
              <Eyebrow>
                {aboutStory.eyebrow}
              </Eyebrow>

              <h2 className="mt-5 max-w-xl text-3xl font-black leading-[1.12] tracking-[-1px] text-[#171717] sm:text-4xl lg:text-[44px]">
                {aboutStory.title}
              </h2>

              <div className="mt-7 max-w-lg space-y-5">
                {aboutStory.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-7 text-gray-500 sm:text-[15px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Quote */}

              <div className="mt-9 flex items-start gap-4 rounded-2xl border border-[#f2b705]/20 bg-white p-5 shadow-sm">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fff8e8]">
                  <Quote
                    size={17}
                    className="text-[#f2b705]"
                  />
                </div>

                <p className="text-sm font-semibold italic leading-6 text-gray-600">
                  "The gate was always open — you just had to be hungry."
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          PHILOSOPHY
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#171717] py-20 sm:py-24">
        <Jaali />

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ed1c24]/10 blur-[100px]" />

        <Container>
          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ed1c24]/10">
              <Quote
                size={23}
                className="text-[#f2b705]"
              />
            </div>

            <p className="mt-7 text-2xl font-black italic leading-tight text-white sm:text-3xl lg:text-4xl">
              Good food fills a plate.

              <span className="text-[#ed1c24]">
                {" "}
                A darbar fills a table with people.
              </span>
            </p>

            <p className="mx-auto mt-6 max-w-md text-xs leading-6 text-white/35">
              That's the difference we cook for, every single service.
            </p>
          </div>
        </Container>
      </section>

      {/* =====================================================
          VALUES
      ===================================================== */}

      <section className="bg-white py-24 sm:py-28">
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>
                How We Cook
              </Eyebrow>

              <h2 className="mt-4 text-3xl font-black tracking-tight text-[#171717] sm:text-4xl">
                Four rules that don't bend.
              </h2>
            </div>

            <p className="max-w-sm text-xs leading-6 text-gray-400">
              Everything else in the kitchen can change with the season.
              These don't.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aboutValues.map((value, index) => (
              <article
                key={value.title}
                className="group relative overflow-hidden rounded-[24px] border border-gray-100 bg-[#fffaf7] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#ed1c24]/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.07)]"
              >
                {/* Number */}

                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-[#ed1c24]">
                    0{index + 1}
                  </span>

                  <Sparkles
                    size={17}
                    className="text-[#f2b705] transition group-hover:rotate-12"
                  />
                </div>

                <div className="mt-8 h-1 w-8 rounded-full bg-[#ed1c24]" />

                <h3 className="mt-5 text-base font-black text-[#171717]">
                  {value.title}
                </h3>

                <p className="mt-2 text-[11px] leading-5 text-gray-400">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================
          EXPERIENCE
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#171717] py-24 sm:py-28">
        <Jaali />

        <div className="pointer-events-none absolute -right-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#ed1c24]/10 blur-[110px]" />

        <Container>
          <div className="relative grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">

            {/* CONTENT */}

            <div>
              <Eyebrow tone="gold">
                {aboutExperience.eyebrow}
              </Eyebrow>

              <h2 className="mt-5 max-w-lg text-3xl font-black leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[44px]">
                {aboutExperience.title}
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-white/45 sm:text-[15px]">
                {aboutExperience.description}
              </p>

              <ul className="mt-9 grid gap-3 sm:grid-cols-2">
                {aboutExperience.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#ed1c24]/10">
                      <Check
                        size={13}
                        className="text-[#ed1c24]"
                      />
                    </span>

                    <span className="text-[10px] font-semibold leading-5 text-white/65">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                to="/reservation"
                className="group mt-10 inline-flex items-center gap-2 rounded-xl bg-[#f2b705] px-7 py-3.5 text-[11px] font-black uppercase tracking-[0.1em] text-[#171717] transition hover:bg-[#dba404]"
              >
                Reserve Your Table

                <ArrowRight
                  size={14}
                  className="transition group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* IMAGE */}

            <ArchFrame
              src={aboutExperience.image}
              alt="Lahori Darbar dining hall"
              className="mx-auto aspect-[3/4] w-full max-w-[380px]"
              ringClass="border-[#f2b705]/25"
            />
          </div>
        </Container>
      </section>

      {/* =====================================================
          QUALITY
      ===================================================== */}

      <section className="bg-[#fffaf7] py-24 sm:py-28">
        <Container>
          <div className="mx-auto max-w-xl text-center">
            <Eyebrow>
              The Craft
            </Eyebrow>

            <h2 className="mt-5 text-3xl font-black tracking-tight text-[#171717] sm:text-4xl">
              Nothing here is shortcut.
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-gray-400">
              We respect traditional cooking while maintaining the quality
              modern guests expect.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {aboutQuality.map((item, index) => (
              <article
                key={item.title}
                className="group rounded-[26px] border border-gray-100 bg-white p-8 shadow-[0_8px_30px_rgba(0,0,0,0.025)] transition duration-300 hover:-translate-y-1 hover:border-[#ed1c24]/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.07)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff1f1] text-[#ed1c24] transition group-hover:bg-[#ed1c24] group-hover:text-white">
                  {index === 0 && <Wheat size={20} />}
                  {index === 1 && <UtensilsCrossed size={20} />}
                  {index === 2 && <ChefHat size={20} />}
                </div>

                <h3 className="mt-6 text-base font-black text-[#171717]">
                  {item.title}
                </h3>

                <p className="mt-3 text-[11px] leading-6 text-gray-400">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================
          WHY US
      ===================================================== */}

      <section className="border-y border-gray-100 bg-white py-20">
        <Container>
          <div className="mb-10">
            <Eyebrow>
              Why Lahori Darbar
            </Eyebrow>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-[#171717] sm:text-4xl">
              Made for people who love good food.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Flame,
                title: "Cooked To Order",
                desc: "Nothing sits under a heat lamp waiting for you.",
              },
              {
                icon: UtensilsCrossed,
                title: "Full Portions",
                desc: "Generous portions designed for sharing.",
              },
              {
                icon: Users,
                title: "Built For Groups",
                desc: "Tables made for families, friends and celebrations.",
              },
              {
                icon: Heart,
                title: "Served With Care",
                desc: "Warm hospitality from the moment you arrive.",
              },
            ].map(({ icon: Icon, title, desc }, index) => (
              <article
                key={title}
                className={`rounded-[22px] border p-7 transition duration-300 hover:-translate-y-1 ${
                  index === 0
                    ? "border-[#171717] bg-[#171717] text-white"
                    : "border-gray-100 bg-[#fffaf7]"
                }`}
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    index === 0
                      ? "bg-[#ed1c24]/15"
                      : "bg-[#fff1f1]"
                  }`}
                >
                  <Icon
                    size={19}
                    className={
                      index === 0
                        ? "text-[#f2b705]"
                        : "text-[#ed1c24]"
                    }
                  />
                </div>

                <h3
                  className={`mt-5 text-base font-black ${
                    index === 0
                      ? "text-white"
                      : "text-[#171717]"
                  }`}
                >
                  {title}
                </h3>

                <p
                  className={`mt-2 text-[11px] leading-5 ${
                    index === 0
                      ? "text-white/40"
                      : "text-gray-400"
                  }`}
                >
                  {desc}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================
          VISIT
      ===================================================== */}

      <section className="bg-[#fffaf7] py-12">
        <Container>
          <div className="grid gap-3 md:grid-cols-3">
            {[
              {
                icon: MapPin,
                label: "Visit Us",
                value: "Lahori Darbar Restaurant",
              },
              {
                icon: Clock3,
                label: "Open Daily",
                value: "11:00 AM – 12:00 AM",
              },
              {
                icon: Users,
                label: "Perfect For",
                value: "Families • Friends • Events",
              },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff1f1]">
                  <Icon
                    size={18}
                    className="text-[#ed1c24]"
                  />
                </div>

                <div>
                  <p className="text-[9px] font-black uppercase tracking-wider text-gray-400">
                    {label}
                  </p>

                  <p className="mt-1 text-[12px] font-bold text-[#171717]">
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="relative overflow-hidden rounded-[32px] bg-[#171717] px-8 py-16 text-center sm:px-14 sm:py-20">
            <Jaali />

            {/* Glow */}

            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#ed1c24]/25 blur-[100px]" />

            <div className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-[#f2b705]/10 blur-[110px]" />

            <div className="relative">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ed1c24]/10">
                <UtensilsCrossed
                  size={20}
                  className="text-[#f2b705]"
                />
              </div>

              <div className="mt-5">
                <Eyebrow tone="gold">
                  {aboutCTA.eyebrow}
                </Eyebrow>
              </div>

              <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                {aboutCTA.title}
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-white/40">
                {aboutCTA.description}
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link
                  to="/menu"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#ed1c24] px-7 py-3.5 text-[11px] font-black uppercase tracking-[0.1em] text-white shadow-[0_10px_30px_rgba(237,28,36,0.2)] transition hover:bg-[#c91017]"
                >
                  {aboutCTA.primaryButton}

                  <ArrowRight
                    size={14}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/reservation"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#f2b705]/30 bg-white/5 px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#f2b705] transition hover:bg-[#f2b705]/10"
                >
                  {aboutCTA.secondaryButton}
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default About;