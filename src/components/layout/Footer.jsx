// src/components/layout/Footer.jsx

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Heart,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

import { BRAND } from "../../constants";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Deals", to: "/deals" },
  { label: "About Us", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

const customerLinks = [
  { label: "My Account", to: "/profile" },
  { label: "Track Order", to: "/profile/orders" },
  { label: "Reservation", to: "/reservation" },
  { label: "Wishlist", to: "/profile/wishlist" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
];

const socials = [
  {
    icon: FaFacebookF,
    href: BRAND?.social?.facebook || "#",
    label: "Facebook",
  },
  {
    icon: FaInstagram,
    href: BRAND?.social?.instagram || "#",
    label: "Instagram",
  },
  {
    icon: FaTwitter,
    href: BRAND?.social?.twitter || "#",
    label: "Twitter",
  },
  {
    icon: FaYoutube,
    href: BRAND?.social?.youtube || "#",
    label: "YouTube",
  },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();

    const value = email.trim();

    if (!value) return;

    setSubscribed(true);
    setEmail("");
  };

  const year = new Date().getFullYear();

  return (
    <footer
      className="
        relative
        overflow-hidden
        bg-[#110a08]
        text-white
        font-poppins
      "
    >
      {/* =====================================================
          BACKGROUND DECORATION
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="
            absolute
            -left-32
            -top-32
            h-72
            w-72
            rounded-full
            bg-[#ed1c24]/8
            blur-[100px]
          "
        />

        <div
          className="
            absolute
            -right-32
            bottom-0
            h-80
            w-80
            rounded-full
            bg-[#f2b705]/5
            blur-[110px]
          "
        />
      </div>

      {/* =====================================================
          MAIN FOOTER
      ====================================================== */}

      <div
        className="
          relative
          mx-auto
          max-w-[1280px]
          px-5
          py-10
          sm:px-6
          sm:py-12
          lg:px-8
          lg:py-14
        "
      >
        <div
          className="
            grid
            gap-9
            sm:grid-cols-2
            lg:grid-cols-12
            lg:gap-8
          "
        >
          {/* =================================================
              BRAND
          ================================================== */}

          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3"
            >
              {/* Logo */}

              <div
                className="
                  flex
                  h-11
                  w-11
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#ed1c24]
                  text-sm
                  font-black
                  text-white
                  shadow-lg
                  shadow-[#ed1c24]/20
                "
              >
                LD
              </div>

              {/* Brand Name */}

              <div>
                <h2
                  className="
                    text-xl
                    font-black
                    tracking-tight
                    text-white
                  "
                >
                  Lahori Darbar
                </h2>

                <p
                  className="
                    mt-0.5
                    text-[8px]
                    font-bold
                    uppercase
                    tracking-[0.22em]
                    text-[#f2b705]
                  "
                >
                  Authentic Cuisine
                </p>
              </div>
            </Link>

            <p
              className="
                mt-4
                max-w-sm
                text-[11px]
                leading-5
                text-gray-400
                sm:text-xs
              "
            >
              {BRAND?.description ||
                "Authentic Pakistani flavors, freshly prepared with premium ingredients and served with love."}
            </p>

            {/* Social */}

            <div className="mt-5 flex items-center gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="
                    flex
                    h-8
                    w-8
                    items-center
                    justify-center
                    rounded-lg
                    border
                    border-white/10
                    bg-white/[0.04]
                    text-gray-400
                    transition-all
                    duration-200
                    hover:border-[#ed1c24]
                    hover:bg-[#ed1c24]
                    hover:text-white
                    hover:-translate-y-0.5
                  "
                >
                  <Icon size={12} />
                </a>
              ))}
            </div>
          </div>

          {/* =================================================
              QUICK LINKS
          ================================================== */}

          <div className="lg:col-span-2">
            <h3
              className="
                text-[10px]
                font-extrabold
                uppercase
                tracking-[0.18em]
                text-white
              "
            >
              Quick Links
            </h3>

            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="
                      text-[11px]
                      font-medium
                      text-gray-400
                      transition-colors
                      duration-200
                      hover:text-[#ed1c24]
                    "
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* =================================================
              CUSTOMER
          ================================================== */}

          <div className="lg:col-span-2">
            <h3
              className="
                text-[10px]
                font-extrabold
                uppercase
                tracking-[0.18em]
                text-white
              "
            >
              Customer
            </h3>

            <ul className="mt-4 space-y-2.5">
              {customerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="
                      text-[11px]
                      font-medium
                      text-gray-400
                      transition-colors
                      duration-200
                      hover:text-[#ed1c24]
                    "
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* =================================================
              CONTACT
          ================================================== */}

          <div className="lg:col-span-4">
            <h3
              className="
                text-[10px]
                font-extrabold
                uppercase
                tracking-[0.18em]
                text-white
              "
            >
              Contact Us
            </h3>

            <div className="mt-4 space-y-3">

              {/* Phone */}

              <a
                href={`tel:${BRAND?.phone || "03138318499"}`}
                className="
                  flex
                  items-center
                  gap-3
                  text-gray-400
                  transition-colors
                  hover:text-white
                "
              >
                <span
                  className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-[#ed1c24]/10
                    text-[#ed1c24]
                  "
                >
                  <Phone size={14} />
                </span>

                <div>
                  <p className="text-[9px] text-gray-500">
                    Call Us
                  </p>

                  <p className="text-[11px] font-bold text-gray-300">
                    {BRAND?.phone || "0313 8318499"}
                  </p>
                </div>
              </a>

              {/* Email */}

              <a
                href={`mailto:${
                  BRAND?.email || "info@lahoridarbar.com"
                }`}
                className="
                  flex
                  items-center
                  gap-3
                  text-gray-400
                  transition-colors
                  hover:text-white
                "
              >
                <span
                  className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-[#f2b705]/10
                    text-[#f2b705]
                  "
                >
                  <Mail size={14} />
                </span>

                <div>
                  <p className="text-[9px] text-gray-500">
                    Email
                  </p>

                  <p className="text-[11px] font-bold text-gray-300">
                    {BRAND?.email ||
                      "info@lahoridarbar.com"}
                  </p>
                </div>
              </a>

              {/* Location */}

              <div className="flex items-start gap-3">
                <span
                  className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-white/5
                    text-gray-400
                  "
                >
                  <MapPin size={14} />
                </span>

                <div>
                  <p className="text-[9px] text-gray-500">
                    Location
                  </p>

                  <p className="text-[11px] leading-4 text-gray-400">
                    23-B MM Alam Road, Gulberg III,
                    Lahore, Pakistan
                  </p>
                </div>
              </div>

              {/* Hours */}

              <div className="flex items-center gap-3">
                <span
                  className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-white/5
                    text-gray-400
                  "
                >
                  <Clock size={14} />
                </span>

                <div>
                  <p className="text-[9px] text-gray-500">
                    Opening Hours
                  </p>

                  <p className="text-[11px] font-semibold text-gray-300">
                    11:00 AM – 01:00 AM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            COMPACT NEWSLETTER
        ====================================================== */}

        <div
          className="
            mt-9
            flex
            flex-col
            gap-4
            rounded-2xl
            border
            border-white/10
            bg-white/[0.035]
            p-4
            sm:flex-row
            sm:items-center
            sm:justify-between
            sm:p-5
          "
        >
          <div>
            <h3
              className="
                text-sm
                font-extrabold
                text-white
              "
            >
              Get exclusive deals 🍔
            </h3>

            <p
              className="
                mt-0.5
                text-[10px]
                text-gray-500
              "
            >
              Subscribe for special offers and new menu updates.
            </p>
          </div>

          <div className="w-full sm:max-w-[360px]">
            {subscribed ? (
              <div
                className="
                  flex
                  items-center
                  gap-2
                  rounded-xl
                  bg-emerald-500/10
                  px-3
                  py-2.5
                  text-emerald-400
                "
              >
                <CheckCircle2 size={15} />

                <span className="text-[10px] font-bold">
                  Successfully subscribed!
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="
                  flex
                  overflow-hidden
                  rounded-xl
                  border
                  border-white/10
                  bg-black/20
                "
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="
                    min-w-0
                    flex-1
                    bg-transparent
                    px-3
                    py-2.5
                    text-[10px]
                    text-white
                    outline-none
                    placeholder:text-gray-600
                  "
                />

                <button
                  type="submit"
                  className="
                    flex
                    items-center
                    gap-1.5
                    bg-[#ed1c24]
                    px-4
                    text-[10px]
                    font-extrabold
                    text-white
                    transition-colors
                    hover:bg-[#c91017]
                  "
                >
                  <Send size={12} />
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* =====================================================
          COPYRIGHT
      ====================================================== */}

      <div
        className="
          relative
          border-t
          border-white/10
          bg-black/30
        "
      >
        <div
          className="
            mx-auto
            flex
            max-w-[1280px]
            flex-col
            items-center
            justify-between
            gap-2
            px-5
            py-3.5
            text-center
            sm:flex-row
            sm:px-6
            sm:text-left
            lg:px-8
          "
        >
          <p className="text-[9px] text-gray-500 sm:text-[10px]">
            © {year}{" "}
            <span className="font-bold text-gray-300">
              Lahori Darbar
            </span>
            . All rights reserved.
          </p>

          <p className="flex items-center gap-1 text-[9px] text-gray-600 sm:text-[10px]">
            Crafted with
            <Heart
              size={11}
              className="fill-[#ed1c24] text-[#ed1c24]"
            />
            for food lovers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;