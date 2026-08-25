import { Link } from "react-router-dom";
import { useState } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { Camera, ChevronDown } from "lucide-react";
import Container from "../../components/common/Container";;

const galleryItems = [
  {
    id: 1,
    title: "Signature Burger",
    category: "Food",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Traditional Tandoor",
    category: "Restaurant",
    image:
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=900&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Fresh Pizza",
    category: "Food",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Restaurant Interior",
    category: "Interior",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "BBQ Platter",
    category: "Food",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=900&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Family Dining",
    category: "Moments",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&auto=format&fit=crop",
  },
  {
    id: 7,
    title: "Chicken Wings",
    category: "Food",
    image:
      "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=900&auto=format&fit=crop",
  },
  {
    id: 8,
    title: "Elegant Dining",
    category: "Interior",
    image:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900&auto=format&fit=crop",
  },
  {
    id: 9,
    title: "Fresh Dessert",
    category: "Food",
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=900&auto=format&fit=crop",
  },
  {
    id: 10,
    title: "Lahori Evening",
    category: "Moments",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900&auto=format&fit=crop",
  },
  {
    id: 11,
    title: "Premium Burger",
    category: "Food",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?w=900&auto=format&fit=crop",
  },
  {
    id: 12,
    title: "Our Dining Hall",
    category: "Interior",
    image:
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=900&auto=format&fit=crop",
  },
];

const categories = ["All", "Food", "Interior", "Moments", "Restaurant"];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#fffaf7] font-poppins text-[#171717] mt-30 ">

      {/* ================= HERO ================= */}
 <section className="relative h-[460px] overflow-hidden bg-[#111111] sm:h-[580px] lg:h-[480px]">

      {/* ================= BACKGROUND IMAGE ================= */}
      <img
        src="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=1800&auto=format&fit=crop"
        alt="Lahori Darbar food"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* ================= IMAGE OVERLAY ================= */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Stronger bottom overlay */}
      <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

      {/* Soft red glow */}
      <div className="absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-[#ed1c24]/10 blur-[120px]" />

      <Container>
        <div className="relative flex h-[520px] items-center justify-center sm:h-[580px] lg:h-[620px]">

          {/* ================= TEXT ================= */}
          <div className="relative z-10 mx-auto max-w-3xl text-center">

            {/* Small Brand Line */}
            <div className="mb-6 flex items-center justify-center gap-4">

              <span className="h-px w-12 bg-white/50 sm:w-16" />

              <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/80 sm:text-[10px]">
                Lahori Darbar
              </span>

              <span className="h-px w-12 bg-white/50 sm:w-16" />

            </div>

            {/* Main Heading */}
     <h1 className="font-poppins text-5xl leading-[0.95] tracking-[-0.04em] text-white sm:text-4xl lg:text-6xl">
  A Glimpse Into
  <span className="mt-2 block text-[#ed1c24]">
    Lahori Darbar
  </span>
</h1>

            {/* Description */}
            <p className="font-poppins mx-auto mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
  Discover our food, our people, and the moments
  that make every visit unforgettable.
</p>

            {/* ================= BOTTOM BRAND ELEMENT ================= */}
            <div className="mt-9 flex items-center justify-center gap-3">

              <span className="h-1 w-1 rounded-full bg-[#ed1c24]" />

              <span className="h-px w-8 bg-[#ed1c24]" />

              <Camera
                size={16}
                strokeWidth={1.8}
                className="text-white/80"
              />

              <span className="h-px w-8 bg-[#ed1c24]" />

              <span className="h-1 w-1 rounded-full bg-[#ed1c24]" />

            </div>

          </div>

          {/* ================= CORNER BRANDING ================= */}
          <div className="absolute bottom-8 left-0 hidden sm:block">
            <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/40">
              Taste • Tradition • Memories
            </p>
          </div>

          <div className="absolute bottom-8 right-0 hidden sm:block">
            <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/40">
              Since 1998
            </p>
          </div>

        </div>
      </Container>
    </section>

      {/* ================= GALLERY ================= */}
      <section className="py-14 sm:py-20">
        <Container>

          {/* Filters */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`
                  rounded-full
                  px-5
                  py-2.5
                  text-[11px]
                  font-bold
                  transition-all
                  duration-200
                  ${
                    activeCategory === category
                      ? "bg-[#ed1c24] text-white shadow-[0_8px_20px_rgba(237,28,36,0.18)]"
                      : "border border-gray-200 bg-white text-gray-500 hover:border-[#ed1c24]/30 hover:text-[#ed1c24]"
                  }
                `}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">

            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedImage(item)}
                className="
                  group
                  relative
                  aspect-square
                  overflow-hidden
                  rounded-2xl
                  bg-gray-100
                  text-left
                  outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#ed1c24]
                  focus-visible:ring-offset-2
                "
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="
                    h-full
                    w-full
                    object-cover
                    transition-transform
                    duration-700
                    ease-out
                    group-hover:scale-110
                  "
                />

                {/* Overlay */}
                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/80
                    via-black/10
                    to-transparent
                    opacity-0
                    transition-opacity
                    duration-300
                    group-hover:opacity-100
                  "
                />

                {/* Content */}
                <div
                  className="
                    absolute
                    inset-x-0
                    bottom-0
                    translate-y-3
                    p-4
                    opacity-0
                    transition-all
                    duration-300
                    group-hover:translate-y-0
                    group-hover:opacity-100
                  "
                >
                  <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#ed1c24]">
                    {item.category}
                  </span>

                  <div className="mt-1 flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-white">
                      {item.title}
                    </h3>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#ed1c24]">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </button>
            ))}

          </div>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-sm text-gray-400">
                No images found in this category.
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="pb-20">
        <Container>
          <div className="relative overflow-hidden rounded-2xl bg-[#111111] px-6 py-12 text-center sm:px-10">

            <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#ed1c24]/20 blur-[90px]" />

            <div className="relative">
              <h2 className="text-2xl font-black text-white sm:text-3xl">
                Ready to taste the difference?
              </h2>

              <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-white/40">
                Come visit Lahori Darbar and experience your favourite
                dishes fresh from our kitchen.
              </p>

              <Link
                to="/menu"
                className="
                  mt-6
                  inline-flex
                  items-center
                  gap-2
                  rounded-lg
                  bg-[#ed1c24]
                  px-6
                  py-3
                  text-[11px]
                  font-bold
                  uppercase
                  tracking-wider
                  text-white
                  shadow-[0_8px_20px_rgba(237,28,36,0.20)]
                  transition
                  hover:bg-[#c91017]
                "
              >
                Explore Menu
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= LIGHTBOX ================= */}
      {selectedImage && (
        <div
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-black/90
            p-4
            backdrop-blur-sm
          "
          onClick={() => setSelectedImage(null)}
        >
          {/* Close */}
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="
              absolute
              right-5
              top-5
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              bg-white/10
              text-white
              transition
              hover:bg-[#ed1c24]
            "
            aria-label="Close image"
          >
            <X size={20} />
          </button>

          {/* Image */}
          <div
            className="relative max-h-[90vh] max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="
                max-h-[78vh]
                w-auto
                max-w-full
                rounded-xl
                object-contain
                shadow-2xl
              "
            />

            <div className="mt-4 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#ed1c24]">
                {selectedImage.category}
              </p>

              <h3 className="mt-1 text-lg font-bold text-white">
                {selectedImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Gallery;