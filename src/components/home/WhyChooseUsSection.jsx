// src/components/home/WhyChooseUsSection.jsx

import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Sparkles,
  Truck,
  Utensils,
} from "lucide-react";

import Container from "../common/Container";

const features = [
  {
    id: 1,
    icon: Utensils,
    title: "Fresh Ingredients",
    description:
      "We use fresh, carefully selected ingredients to deliver delicious food every time.",
    tag: "100% Fresh",
  },
  {
    id: 2,
    icon: Truck,
    title: "Fast Delivery",
    description:
      "Your order is prepared quickly and delivered hot and fresh to your doorstep.",
    tag: "Quick Delivery",
  },
  {
    id: 3,
    icon: Sparkles,
    title: "Best Quality",
    description:
      "From preparation to packaging, we focus on quality in every single order.",
    tag: "Top Quality",
  },
  {
    id: 4,
    icon: ShieldCheck,
    title: "Safe & Reliable",
    description:
      "Enjoy a secure ordering experience with reliable service you can trust.",
    tag: "Trusted Service",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#fafafa] py-14 sm:py-18 lg:py-24">

      {/* =====================================================
          BACKGROUND DECORATIONS
      ===================================================== */}

      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#ed1c24]/5 blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-100/60 blur-[100px]" />

      <Container>

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="relative z-10 mb-10 text-center sm:mb-14">

          {/* Small Label */}
          <div className="mb-4 flex items-center justify-center gap-3">

            <span className="h-[2px] w-8 rounded-full bg-[#ed1c24]" />

            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#ed1c24] sm:text-xs">
              Why Choose Us
            </span>

            <span className="h-[2px] w-8 rounded-full bg-[#ed1c24]" />

          </div>

          {/* Heading */}
          <h2
            className="
              text-3xl
              font-black
              tracking-tight
              text-[#202020]
              sm:text-4xl
              lg:text-5xl
            "
          >
            We Make Every Bite
            <span className="ml-2 text-[#ed1c24]">
              Worth It
            </span>
          </h2>

          {/* Description */}
          <p
            className="
              mx-auto
              mt-4
              max-w-2xl
              text-sm
              leading-6
              text-gray-500
              sm:text-base
            "
          >
            Great food is more than just taste. From fresh ingredients
            to fast delivery, we make sure every part of your experience
            is simple, delicious, and reliable.
          </p>

        </div>


        {/* =====================================================
            MAIN CONTENT
        ===================================================== */}

        <div className="relative z-10 grid gap-5 lg:grid-cols-[0.8fr_1.5fr]">

          {/* =================================================
              LEFT FEATURE PANEL
          ================================================= */}

          <div
            className="
              relative
              overflow-hidden
              rounded-[28px]
              bg-[#ed1c24]
              p-7
              text-white
              shadow-xl
              shadow-[#ed1c24]/10
              sm:p-9
              lg:p-10
            "
          >

            {/* Decorative Circle */}
            <div
              className="
                pointer-events-none
                absolute
                -right-24
                -top-24
                h-64
                w-64
                rounded-full
                border-[35px]
                border-white/10
              "
            />

            <div
              className="
                pointer-events-none
                absolute
                -bottom-24
                -left-24
                h-64
                w-64
                rounded-full
                bg-white/5
              "
            />

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col justify-between">

              <div>

                {/* Icon */}
                <div
                  className="
                    mb-7
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    bg-white/15
                    backdrop-blur-sm
                  "
                >
                  <Sparkles size={25} />
                </div>

                {/* Label */}
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
                  Our Promise
                </span>

                {/* Heading */}
                <h3
                  className="
                    mt-3
                    text-3xl
                    font-black
                    leading-tight
                    sm:text-4xl
                  "
                >
                  Quality you can
                  <span className="block text-white/70">
                    taste.
                  </span>
                </h3>

                {/* Description */}
                <p className="mt-5 text-sm leading-6 text-white/70">
                  We believe every customer deserves great food,
                  great service, and an experience worth coming back for.
                </p>

              </div>


              {/* Bottom */}
              <div className="mt-10">

                <div className="mb-5 h-px w-full bg-white/15" />

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-2xl font-black">
                      4.9/5
                    </p>

                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/50">
                      Customer Rating
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Sparkles
                        key={star}
                        size={14}
                        fill="currentColor"
                        className="text-white"
                      />
                    ))}
                  </div>

                </div>

              </div>

            </div>

          </div>


          {/* =================================================
              FEATURES GRID
          ================================================= */}

          <div className="grid gap-4 sm:grid-cols-2">

            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.id}
                  className="
                    group
                    relative
                    overflow-hidden
                    rounded-[24px]
                    border
                    border-gray-100
                    bg-white
                    p-6
                    shadow-sm
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-[#ed1c24]/20
                    hover:shadow-xl
                    hover:shadow-[#ed1c24]/5
                    sm:p-7
                  "
                >

                  {/* Number */}
                  <span
                    className="
                      absolute
                      right-5
                      top-5
                      text-4xl
                      font-black
                      text-gray-100
                      transition-colors
                      duration-300
                      group-hover:text-[#ed1c24]/10
                    "
                  >
                    0{index + 1}
                  </span>


                  {/* Icon */}
                  <div
                    className="
                      relative
                      z-10
                      mb-5
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-2xl
                      bg-[#ed1c24]/10
                      text-[#ed1c24]
                      transition-all
                      duration-300
                      group-hover:bg-[#ed1c24]
                      group-hover:text-white
                      group-hover:shadow-lg
                      group-hover:shadow-[#ed1c24]/20
                    "
                  >
                    <Icon size={22} />
                  </div>


                  {/* Title */}
                  <h3
                    className="
                      relative
                      z-10
                      text-lg
                      font-black
                      text-[#202020]
                      transition-colors
                      duration-300
                      group-hover:text-[#ed1c24]
                    "
                  >
                    {feature.title}
                  </h3>


                  {/* Description */}
                  <p
                    className="
                      relative
                      z-10
                      mt-2
                      text-sm
                      leading-6
                      text-gray-500
                    "
                  >
                    {feature.description}
                  </p>


                  {/* Bottom Tag */}
                  <div
                    className="
                      relative
                      z-10
                      mt-5
                      flex
                      items-center
                      justify-between
                    "
                  >

                    <span
                      className="
                        inline-flex
                        items-center
                        gap-1.5
                        rounded-full
                        bg-gray-50
                        px-3
                        py-1.5
                        text-[10px]
                        font-bold
                        text-gray-500
                        transition-colors
                        duration-300
                        group-hover:bg-[#ed1c24]/5
                        group-hover:text-[#ed1c24]
                      "
                    >
                      <CheckCircle2 size={12} />

                      {feature.tag}
                    </span>


                    <span
                      className="
                        flex
                        h-8
                        w-8
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-gray-100
                        text-gray-400
                        transition-all
                        duration-300
                        group-hover:border-[#ed1c24]
                        group-hover:bg-[#ed1c24]
                        group-hover:text-white
                      "
                    >
                      <ArrowRight size={14} />
                    </span>

                  </div>

                </article>
              );
            })}

          </div>

        </div>


        {/* =====================================================
            BOTTOM TRUST BAR
        ===================================================== */}

        <div
          className="
            relative
            z-10
            mt-5
            flex
            flex-col
            gap-4
            rounded-2xl
            border
            border-gray-100
            bg-white
            p-5
            shadow-sm
            sm:flex-row
            sm:items-center
            sm:justify-between
            sm:px-7
          "
        >

          {/* Left */}
          <div className="flex items-center gap-3">

            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-[#ed1c24]/10
                text-[#ed1c24]
              "
            >
              <Clock3 size={18} />
            </div>

            <div>
              <p className="text-sm font-bold text-[#202020]">
                Always here when you need us
              </p>

              <p className="mt-0.5 text-xs text-gray-400">
                Fast service. Fresh food. Happy customers.
              </p>
            </div>

          </div>


          {/* Right */}
          <div className="flex items-center gap-2">

            <span className="flex h-2 w-2 rounded-full bg-green-500" />

            <span className="text-xs font-bold text-gray-500">
              Online & Ready to Serve
            </span>

          </div>

        </div>

      </Container>
    </section>
  );
};

export default WhyChooseUsSection;