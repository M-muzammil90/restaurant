// src/components/home/PromotionSection.jsx

import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import Container from "../common/Container";

const promotions = [
  {
    id: 1,
    title: "Burger Deal",
    image:
      "https://www.kfcpakistan.com/static/media/pickup.a1ba2c21d4d480d9de3a.jpg",
  },
  {
    id: 2,
    title: "Pizza Deal",
    image:
      "https://www.kfcpakistan.com/static/media/mitaoBhook.22dd9e0f28c298811242.jpg",
  },
  {
    id: 3,
    title: "Chicken Deal",
    image:
      "https://www.kfcpakistan.com/static/media/downloadApp.fb1cf20145aa7fa4225e.png",
  },
  {
    id: 4,
    title: "Dessert Deal",
    image:
      "https://www.kfcpakistan.com/images/ef9d2930-8dd9-11f1-9b5d-b127f5f8f1ee-a5551e0e-139f-4bc8-94c4-4b66d881ef97_desktop_image-2026-08-01185059.jpeg",
  },
];

const PromotionSection = () => {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <Container>

        {/* ================= HEADER ================= */}
        <div className="mb-8 flex items-end justify-between sm:mb-10">

          <div>
            <span className="mb-2 block text-xs font-extrabold uppercase tracking-[0.2em] text-[#ed1c24]">
              Exclusive Offers
            </span>

            <h2 className="text-3xl font-black tracking-tight text-[#262626] sm:text-4xl">
              Grab Our{" "}
              <span className="text-[#ed1c24]">
                Best Deals
              </span>
            </h2>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Delicious deals made just for you.
            </p>
          </div>

          <Link
            to="/deals"
            className="group hidden items-center gap-2 text-sm font-bold text-[#262626] sm:flex"
          >
            View All

            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 transition-all duration-300 group-hover:border-[#ed1c24] group-hover:bg-[#ed1c24] group-hover:text-white">
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:rotate-12"
              />
            </span>
          </Link>

        </div>


        {/* ================= DEAL GRID ================= */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {promotions.map((deal) => (
            <Link
              key={deal.id}
              to="/deals"
              className="
                group
                relative
                block
                overflow-hidden
                rounded-2xl
                bg-gray-100
                shadow-sm
                transition-all
                duration-500
                hover:-translate-y-1
                hover:shadow-xl
              "
            >

              {/* Image */}
              <img
                src={deal.image}
                alt={deal.title}
                loading="lazy"
                className="
                  aspect-[16/8]
                  h-full
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  ease-out
                  group-hover:scale-105
                "
                onError={(e) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&h=650&fit=crop&auto=format";
                }}
              />

              {/* Dark Hover Overlay */}
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/50
                  via-black/5
                  to-transparent
                  opacity-60
                  transition-opacity
                  duration-500
                  group-hover:opacity-100
                "
              />

              {/* Hover Arrow */}
              <div
                className="
                  absolute
                  right-5
                  top-5
                  flex
                  h-10
                  w-10
                  translate-y-2
                  items-center
                  justify-center
                  rounded-full
                  bg-white
                  text-[#ed1c24]
                  opacity-0
                  shadow-lg
                  transition-all
                  duration-300
                  group-hover:translate-y-0
                  group-hover:opacity-100
                "
              >
                <ArrowUpRight size={18} />
              </div>

            </Link>
          ))}

        </div>


        {/* ================= MOBILE BUTTON ================= */}
        <div className="mt-7 flex justify-center sm:hidden">

          <Link
            to="/deals"
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-[#ed1c24]
              px-6
              py-3
              text-sm
              font-bold
              text-white
              shadow-lg
              shadow-[#ed1c24]/20
            "
          >
            View All Deals

            <ArrowUpRight size={17} />
          </Link>

        </div>

      </Container>
    </section>
  );
};

export default PromotionSection;