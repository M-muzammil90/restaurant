// src/components/menu/MenuCustomerReviews.jsx

import { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MessageSquarePlus,
  Star,
  ThumbsUp,
  X,
} from "lucide-react";

import Container from "../common/Container";

/* ============================================================
   BRAND
============================================================ */

const BRAND = {
  primary: "#ed1c24",
  dark: "#171717",
  background: "#fffff",
};

/* ============================================================
   REVIEWS
============================================================ */

const INITIAL_REVIEWS = [
  {
    id: 1,
    name: "Hamza Malik",
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80",
    rating: 5,
    date: "2 days ago",
    dish: "Special BBQ Platter",
    comment:
      "The BBQ platter was absolutely divine! Meat was super tender, spices were spot-on, and delivery was fast. Definitely ordering again!",
    likes: 14,
    verified: true,
  },
  {
    id: 2,
    name: "Ayesha Khan",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    rating: 5,
    date: "1 week ago",
    dish: "Zinger Crunch Burger",
    comment:
      "Hands down the best burger in town. Extra crispy fillet and secret sauce made it extraordinary. Highly recommended!",
    likes: 9,
    verified: true,
  },
  {
    id: 3,
    name: "Shahzaib Ahmed",
    avatar:
      "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&q=80",
    rating: 4,
    date: "2 weeks ago",
    dish: "Chicken Karahi",
    comment:
      "Authentic taste with fresh Naan. Packaging was neat and hot upon arrival. Loved the overall food quality.",
    likes: 6,
    verified: true,
  },
];

/* ============================================================
   DISHES
============================================================ */

const DISH_OPTIONS = [
  "Special BBQ Platter",
  "Zinger Crunch Burger",
  "Chicken Karahi",
  "Chicken Biryani",
  "Chicken Tikka",
  "Family Deal",
];

/* ============================================================
   RATING STARS
============================================================ */

const RatingStars = ({ rating = 0, size = 14 }) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={
            star <= rating
              ? "fill-[#ed1c24] text-[#ed1c24]"
              : "text-[#ddd4d1]"
          }
        />
      ))}
    </div>
  );
};

/* ============================================================
   MAIN COMPONENT
============================================================ */

const MenuCustomerReviews = () => {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);

  const [likesCount, setLikesCount] = useState(() =>
    INITIAL_REVIEWS.reduce(
      (acc, review) => ({
        ...acc,
        [review.id]: review.likes,
      }),
      {}
    )
  );

  const [likedPosts, setLikedPosts] = useState({});

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    dish: "",
    rating: 0,
    comment: "",
  });

  /* ============================================================
     LIKE
  ============================================================ */

  const toggleLike = (id) => {
    const alreadyLiked = likedPosts[id];

    setLikedPosts((prev) => ({
      ...prev,
      [id]: !alreadyLiked,
    }));

    setLikesCount((prev) => ({
      ...prev,
      [id]: alreadyLiked ? prev[id] - 1 : prev[id] + 1,
    }));
  };

  /* ============================================================
     INPUT
  ============================================================ */

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ============================================================
     SUBMIT
  ============================================================ */

  const handleSubmitReview = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.dish ||
      !formData.rating ||
      !formData.comment.trim()
    ) {
      return;
    }

    const newReview = {
      id: Date.now(),
      name: formData.name.trim(),
      avatar:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80",
      rating: formData.rating,
      date: "Just now",
      dish: formData.dish,
      comment: formData.comment.trim(),
      likes: 0,
      verified: false,
    };

    setReviews((prev) => [newReview, ...prev]);

    setLikesCount((prev) => ({
      ...prev,
      [newReview.id]: 0,
    }));

    setSubmitted(true);

    setFormData({
      name: "",
      dish: "",
      rating: 0,
      comment: "",
    });

    setTimeout(() => {
      setSubmitted(false);
      setIsFormOpen(false);
    }, 2200);
  };

  /* ============================================================
     CLOSE FORM
  ============================================================ */

  const closeForm = () => {
    setIsFormOpen(false);
    setSubmitted(false);
    setHoverRating(0);
  };

  /* ============================================================
     UI
  ============================================================ */

  return (
    <section
      className="relative overflow-hidden border-t border-[#f1e4df] bg-[#fffaf7] py-14 sm:py-18 lg:py-20"
      style={{
        "--brand-primary": BRAND.primary,
        "--brand-dark": BRAND.dark,
      }}
    >
      {/* Background Decoration */}

      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-[#ed1c24]/[0.035] blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#ed1c24]/[0.025] blur-3xl" />

      <Container>
        {/* ========================================================
            HEADER
        ======================================================== */}

        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#ed1c24]" />

              <span className="font-poppins text-[10px] font-black uppercase tracking-[0.2em] text-[#ed1c24]">
                Customer Stories
              </span>
            </div>

            <h2 className="font-poppins text-3xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-4xl lg:text-[40px]">
              Loved by{" "}
              <span className="text-[#ed1c24]">Food Lovers</span>
            </h2>

            <p className="mt-3 max-w-xl font-poppins text-xs leading-6 text-gray-500 sm:text-sm">
              Real experiences from our customers who turned their cravings
              into memorable meals.
            </p>
          </div>

          {/* Rating */}

          <div className="flex w-fit items-center gap-4 rounded-2xl border border-[#eadfda] bg-white px-5 py-3.5 shadow-[0_8px_30px_rgba(23,23,23,0.04)]">
            <div className="text-center">
              <span className="block font-poppins text-3xl font-black leading-none text-[#171717]">
                4.9
              </span>

              <div className="mt-1.5 flex justify-center">
                <RatingStars rating={5} size={11} />
              </div>
            </div>

            <div className="h-10 w-px bg-[#eee4e0]" />

            <div>
              <p className="font-poppins text-xs font-extrabold text-[#171717]">
                Excellent Rating
              </p>

              <p className="mt-1 font-poppins text-[10px] text-gray-400">
                1,250+ verified reviews
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================
            REVIEW FORM DROPDOWN
        ======================================================== */}

     {/* ========================================================
    REVIEW FORM DROPDOWN
======================================================== */}

<div
  className={`mb-10 overflow-hidden rounded-[22px] border bg-white shadow-[0_8px_30px_rgba(23,23,23,0.04)] transition-all duration-300 ${
    isFormOpen
      ? "border-[#ed1c24]/20"
      : "border-[#eadfda]"
  }`}
>
  {/* ======================================================
      FORM TRIGGER
  ====================================================== */}

  <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
        <MessageSquarePlus size={17} />
      </div>

      <div>
        <p className="font-poppins text-[9px] font-black uppercase tracking-[0.16em] text-[#ed1c24]">
          Your Experience Matters
        </p>

        <h3 className="mt-0.5 font-poppins text-sm font-extrabold text-[#171717]">
          Enjoyed your meal?
        </h3>
      </div>
    </div>

    <button
      type="button"
      onClick={() => {
        setSubmitted(false);
        setIsFormOpen((prev) => !prev);
      }}
      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#ed1c24] px-4 py-2.5 font-poppins text-[11px] font-extrabold text-white shadow-[0_6px_18px_rgba(237,28,36,0.16)] transition-all duration-300 hover:bg-[#171717] active:scale-95"
    >
      <MessageSquarePlus size={14} />

      {isFormOpen ? "Close Form" : "Write a Review"}

      {isFormOpen ? (
        <ChevronUp size={14} />
      ) : (
        <ChevronDown size={14} />
      )}
    </button>
  </div>

  {/* ======================================================
      FORM
  ====================================================== */}

  {isFormOpen && (
    <div className="border-t border-[#f0e5e1] bg-[#fffaf7] px-5 py-5 sm:px-6">
      {submitted ? (
        /* SUCCESS STATE */

        <div className="flex flex-col items-center justify-center py-7 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ed1c24] text-white shadow-[0_8px_20px_rgba(237,28,36,0.2)]">
            <Check size={21} strokeWidth={3} />
          </div>

          <h3 className="mt-3 font-poppins text-base font-extrabold text-[#171717]">
            Review Submitted!
          </h3>

          <p className="mt-1 max-w-sm font-poppins text-[10px] text-gray-500">
            Thank you for sharing your experience with Lahori Darbar.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmitReview}>
          {/* FORM HEADER */}

          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-poppins text-sm font-extrabold text-[#171717]">
                Share Your Experience
              </h3>

              <p className="mt-0.5 font-poppins text-[10px] text-gray-400">
                Tell us what you loved about your meal.
              </p>
            </div>

            <button
              type="button"
              onClick={closeForm}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#eadfda] bg-white text-gray-400 transition hover:border-[#ed1c24] hover:text-[#ed1c24]"
            >
              <X size={14} />
            </button>
          </div>

          {/* ==================================================
              FIRST ROW
          ================================================== */}

          <div className="grid gap-4 md:grid-cols-2">
            {/* NAME */}

            <div>
              <label className="mb-1.5 block font-poppins text-[10px] font-extrabold text-[#171717]">
                Your Name
                <span className="ml-1 text-[#ed1c24]">*</span>
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your name"
                className="h-10 w-full rounded-lg border border-[#e5dcd8] bg-white px-3.5 font-poppins text-[11px] text-[#171717] outline-none transition-all placeholder:text-gray-400 focus:border-[#ed1c24] focus:ring-3 focus:ring-[#ed1c24]/10"
                required
              />
            </div>

            {/* DISH */}

            <div>
              <label className="mb-1.5 block font-poppins text-[10px] font-extrabold text-[#171717]">
                Ordered Item
                <span className="ml-1 text-[#ed1c24]">*</span>
              </label>

              <select
                name="dish"
                value={formData.dish}
                onChange={handleInputChange}
                className={`h-10 w-full rounded-lg border border-[#e5dcd8] bg-white px-3.5 font-poppins text-[11px] outline-none transition-all focus:border-[#ed1c24] focus:ring-3 focus:ring-[#ed1c24]/10 ${
                  formData.dish
                    ? "text-[#171717]"
                    : "text-gray-400"
                }`}
                required
              >
                <option value="">
                  Select your ordered item
                </option>

                {DISH_OPTIONS.map((dish) => (
                  <option key={dish} value={dish}>
                    {dish}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* ==================================================
              SECOND ROW
          ================================================== */}

          <div className="mt-4 grid gap-4 md:grid-cols-[220px_1fr]">
            {/* RATING */}

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="font-poppins text-[10px] font-extrabold text-[#171717]">
                  Your Rating
                  <span className="ml-1 text-[#ed1c24]">*</span>
                </label>

                <span className="font-poppins text-[9px] font-bold text-gray-400">
                  {formData.rating
                    ? `${formData.rating}/5`
                    : "Rate"}
                </span>
              </div>

              <div
                className="flex h-10 items-center rounded-lg border border-[#e5dcd8] bg-white px-2"
                onMouseLeave={() => setHoverRating(0)}
              >
                {[1, 2, 3, 4, 5].map((star) => {
                  const active =
                    star <=
                    (hoverRating || formData.rating);

                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          rating: star,
                        }))
                      }
                      onMouseEnter={() =>
                        setHoverRating(star)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-md transition hover:bg-[#fff1f1] active:scale-90"
                    >
                      <Star
                        size={16}
                        className={
                          active
                            ? "fill-[#ed1c24] text-[#ed1c24]"
                            : "text-[#d8cdca]"
                        }
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* REVIEW */}

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="font-poppins text-[10px] font-extrabold text-[#171717]">
                  Your Review
                  <span className="ml-1 text-[#ed1c24]">*</span>
                </label>

                <span className="font-poppins text-[9px] text-gray-400">
                  {formData.comment.length}/300
                </span>
              </div>

              <textarea
                name="comment"
                value={formData.comment}
                onChange={handleInputChange}
                rows={2}
                maxLength={300}
                placeholder="Tell us about the taste, quality or delivery..."
                className="h-16 w-full resize-none rounded-lg border border-[#e5dcd8] bg-white px-3.5 py-2.5 font-poppins text-[11px] leading-5 text-[#171717] outline-none transition-all placeholder:text-gray-400 focus:border-[#ed1c24] focus:ring-3 focus:ring-[#ed1c24]/10"
                required
              />
            </div>
          </div>

          {/* ==================================================
              BOTTOM ACTION
          ================================================== */}

          <div className="mt-4 flex flex-col gap-3 border-t border-[#eee3df] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#ed1c24] text-white">
                <Check size={12} strokeWidth={3} />
              </div>

              <p className="font-poppins text-[9px] leading-4 text-gray-500">
                Honest reviews help us serve you better.
              </p>
            </div>

            <button
              type="submit"
              disabled={
                !formData.name.trim() ||
                !formData.dish ||
                !formData.rating ||
                !formData.comment.trim()
              }
              className="group inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#ed1c24] px-6 font-poppins text-[10px] font-extrabold text-white shadow-[0_7px_18px_rgba(237,28,36,0.16)] transition-all hover:bg-[#171717] active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none"
            >
              Submit Review

              <ArrowRight
                size={13}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>
        </form>
      )}
    </div>
  )}
</div>
        {/* ========================================================
            LARGE PREMIUM REVIEW CARDS
        ======================================================== */}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.slice(0, 6).map((review) => {
            const isLiked = likedPosts[review.id];

            return (
              <article
                key={review.id}
                className="group relative flex min-h-[310px] flex-col justify-between overflow-hidden rounded-[24px] border border-[#eadfda] bg-white p-6 shadow-[0_8px_30px_rgba(23,23,23,0.035)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ed1c24]/20 hover:shadow-[0_20px_45px_rgba(23,23,23,0.09)]"
              >
                {/* Top Accent */}

                <div className="absolute left-0 right-0 top-0 h-[3px] bg-[#ed1c24] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* User */}

                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="relative shrink-0">
                        <img
                          src={review.avatar}
                          alt={review.name}
                          loading="lazy"
                          className="h-12 w-12 rounded-full object-cover ring-2 ring-[#fff1f1] transition-transform duration-300 group-hover:scale-105"
                        />

                        {review.verified && (
                          <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-[#ed1c24]">
                            <Check
                              size={9}
                              strokeWidth={3}
                              className="text-white"
                            />
                          </span>
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-poppins text-sm font-bold text-[#171717]">
                            {review.name}
                          </h3>

                          {review.verified && (
                            <CheckCircle2
                              size={12}
                              className="text-[#ed1c24]"
                            />
                          )}
                        </div>

                        <p className="mt-0.5 font-poppins text-[10px] text-gray-400">
                          {review.date}
                        </p>
                      </div>
                    </div>

                    {/* Rating */}

                    <div className="flex items-center gap-1.5 rounded-lg bg-[#fff1f1] px-2.5 py-1.5">
                      <Star
                        size={11}
                        className="fill-[#ed1c24] text-[#ed1c24]"
                      />

                      <span className="font-poppins text-[10px] font-black text-[#ed1c24]">
                        {review.rating}.0
                      </span>
                    </div>
                  </div>

                  {/* Dish */}

                  <div className="mt-5">
                    <span className="inline-flex rounded-lg border border-[#f2dedd] bg-[#fff7f7] px-2.5 py-1.5 font-poppins text-[9px] font-bold text-[#ed1c24]">
                      Ordered · {review.dish}
                    </span>
                  </div>

                  {/* Comment */}

                  <p className="mt-4 font-poppins text-xs leading-6 text-gray-600">
                    “{review.comment}”
                  </p>
                </div>

                {/* Footer */}

                <div className="mt-6 flex items-center justify-between border-t border-[#f2e9e6] pt-4">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ed1c24]" />

                    <span className="font-poppins text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      {review.verified
                        ? "Verified Purchase"
                        : "Customer Review"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleLike(review.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-poppins text-[10px] font-bold transition-all duration-200 active:scale-95 ${
                      isLiked
                        ? "bg-[#ed1c24] text-white"
                        : "bg-[#f8f4f2] text-gray-500 hover:bg-[#fff1f1] hover:text-[#ed1c24]"
                    }`}
                  >
                    <ThumbsUp
                      size={12}
                      className={isLiked ? "fill-white" : ""}
                    />

                    <span>Helpful</span>

                    <span className="font-black">
                      ({likesCount[review.id]})
                    </span>
                  </button>
                </div>

                {/* Bottom Accent */}

                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#ed1c24] transition-all duration-500 group-hover:w-full" />
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default MenuCustomerReviews;