import { Search, Utensils, ArrowDown } from "lucide-react";
import Container from "../common/Container";

const MenuHero = ({ search, setSearch }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    /* Laptop Screen (lg:) par wrapper layout ki minimum height exact 400px set ki hai */
    <section className="relative min-h-[400px] overflow-hidden sm:min-h-[580px] lg:min-h-[500px] lg:h-[400px] mt-25">

      {/* =====================================================
          BACKGROUND IMAGE
      ====================================================== */}

      <div className="absolute inset-0">
        <img
          src="https://www.kfcpakistan.com/images/f6ead8f0-5d7c-11f1-98e8-e3eda9748203-Web_desktop_image-2026-06-01054432.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/65" />

        {/* Bottom Gradient */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />

        {/* Red Brand Glow */}
        <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ed1c24]/10 blur-[120px]" />
      </div>


      {/* =====================================================
          CONTENT
      ====================================================== */}

      <Container>
        {/* Inner inner spacing container ko lg: screen par tight kiya hai taake height 400px mein fit aaye */}
        <div className="relative z-10 flex min-h-[500px] flex-col items-center justify-center py-12 text-center sm:min-h-[580px] lg:min-h-[400px] lg:h-[400px] lg:py-6">

          {/* Small Label */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-4 py-1.5 backdrop-blur-md lg:mb-3 pt-20">

            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ed1c24]">
              <Utensils
                size={13}
                className="text-white"
              />
            </span>

            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80 sm:text-xs">
              Explore Our Menu
            </span>

          </div>


          {/* Heading */}
          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-6xl">

            Something Delicious
            <span className="block text-[#ed1c24]">
              Is Waiting For You
            </span>

          </h1>


          {/* Description */}
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 sm:text-base lg:text-sm lg:mt-3">
            Discover burgers, pizzas, crispy chicken, refreshing drinks,
            desserts and more — freshly prepared just the way you love them.
          </p>


          {/* =================================================
              SEARCH BAR
          ================================================== */}

          <form
            onSubmit={handleSubmit}
            className="mt-6 w-full max-w-2xl sm:mt-8 lg:mt-5"
          >
            <div
              className="
                flex
                w-full
                items-center
                rounded-2xl
                border
                border-white/20
                bg-white
                p-1.5
                shadow-[0_20px_70px_rgba(0,0,0,0.35)]
                transition-all
                duration-300
                focus-within:border-[#ed1c24]
                focus-within:ring-4
                focus-within:ring-[#ed1c24]/20
              "
            >

              {/* Search Icon */}
              <div className="flex h-11 w-11 shrink-0 items-center justify-center text-gray-400 sm:h-14 sm:w-14 lg:h-12 lg:w-12">
                <Search size={20} />
              </div>


              {/* Input */}
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search burgers, pizza, chicken..."
                aria-label="Search menu"
                className="
                  h-11
                  min-w-0
                  flex-1
                  bg-transparent
                  px-1
                  text-sm
                  font-medium
                  text-[#222]
                  outline-none
                  placeholder:text-gray-400
                  sm:h-14
                  sm:text-base
                  lg:h-12
                "
              />


              {/* Search Button */}
              <button
                type="submit"
                className="
                  h-11
                  shrink-0
                  rounded-xl
                  bg-[#ed1c24]
                  px-5
                  text-sm
                  font-bold
                  text-white
                  shadow-lg
                  shadow-[#ed1c24]/20
                  transition-all
                  duration-300
                  hover:bg-[#c9151c]
                  hover:shadow-[#ed1c24]/30
                  active:scale-95
                  sm:h-14
                  sm:px-7
                  lg:h-12
                "
              >
                Search
              </button>

            </div>
          </form>


          {/* =================================================
              TRUST LINE
          ================================================== */}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] text-white/40 sm:text-xs lg:mt-4">

            <span>Fresh Ingredients</span>

            <span className="h-1 w-1 rounded-full bg-[#ed1c24]" />

            <span>Premium Quality</span>

            <span className="h-1 w-1 rounded-full bg-[#ed1c24]" />

            <span>Fast Delivery</span>

          </div>

        </div>
      </Container>

    </section>
  );
};

export default MenuHero;
