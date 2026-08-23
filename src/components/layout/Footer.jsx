// src/components/layout/Footer.jsx

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  Send,
  CheckCircle2,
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
  { label: "My Orders", to: "/profile/orders" },
  { label: "Reservations", to: "/profile/reservations" },
  { label: "Wishlist", to: "/profile/wishlist" },
];

const socials = [
  {
    icon: FaFacebookF,
    href: BRAND.social.facebook,
    label: "Facebook",
  },
  {
    icon: FaInstagram,
    href: BRAND.social.instagram,
    label: "Instagram",
  },
  {
    icon: FaTwitter,
    href: BRAND.social.twitter,
    label: "Twitter / X",
  },
  {
    icon: FaYoutube,
    href: BRAND.social.youtube,
    label: "YouTube",
  },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event) => {
    event.preventDefault();

    const value = email.trim();

    if (!value) return;

    setSubscribed(true);
    setEmail("");
  };

  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden bg-[#130b08] text-white"
      aria-label="Site footer"
    >
      {/* ======================================================
          DECORATIVE BACKGROUND
      ======================================================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#ed1c24]/8 blur-3xl" />

        <div className="absolute right-[-120px] top-[-80px] h-96 w-96 rounded-full bg-[#c8922a]/8 blur-3xl" />

        <div className="absolute bottom-0 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-[#ed1c24]/5 blur-3xl" />
      </div>

      {/* ======================================================
          TOP BRAND STRIP
      ======================================================= */}
      <div className="relative border-b border-white/8">
        <div className="mx-auto max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#f2b705] shadow-[0_0_12px_rgba(242,183,5,0.7)]" />

              <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">
                Authentic Pakistani Cuisine
              </p>
            </div>

            <div className="flex items-center gap-2 font-poppins text-[10px] font-medium text-white/35">
              <Clock size={13} className="text-[#c8922a]" />
              Open Daily
              <span className="text-white/15">•</span>
              11:00 AM – 12:00 AM
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          MAIN FOOTER
      ======================================================= */}
      <div className="relative mx-auto max-w-[1500px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">

          {/* ==================================================
              BRAND
          =================================================== */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="group inline-flex items-center gap-3"
              aria-label="Lahori Darbar home"
            >
              <div className="relative">
                <div
                  className="
                    absolute
                    inset-0
                    rounded-2xl
                    bg-[#ed1c24]/25
                    blur-xl
                    opacity-0
                    transition
                    duration-300
                    group-hover:opacity-100
                  "
                />

                <div
                  className="
                    relative
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[#ed1c24]
                    shadow-[0_10px_26px_rgba(237,28,36,0.24)]
                    transition
                    duration-300
                    group-hover:scale-105
                  "
                >
                  <span className="font-poppins text-base font-black text-white">
                    LD
                  </span>
                </div>
              </div>

              <div>
                <h2 className="font-poppins text-xl font-extrabold tracking-[-0.4px] text-white">
                  Lahori Darbar
                </h2>

                <p className="mt-1 font-poppins text-[8px] font-semibold uppercase tracking-[0.28em] text-[#d6a43c]">
                  Premium Dining Experience
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-md font-poppins text-sm leading-7 text-white/45">
              {BRAND.description}
            </p>

            {/* Social */}
            <div className="mt-7">
              <p className="mb-3 font-poppins text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
                Follow Us
              </p>

              <div className="flex items-center gap-2.5">
                {socials.map(
                  ({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-xl
                        border
                        border-white/10
                        bg-white/[0.03]
                        text-white/50
                        transition-all
                        duration-200
                        hover:-translate-y-0.5
                        hover:border-[#ed1c24]/50
                        hover:bg-[#ed1c24]
                        hover:text-white
                        hover:shadow-[0_8px_20px_rgba(237,28,36,0.22)]
                      "
                    >
                      <Icon size={15} />
                    </a>
                  )
                )}
              </div>
            </div>

            {/* Mini trust */}
            <div className="mt-7 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 font-poppins text-[9px] font-semibold text-white/40">
                Fresh Ingredients
              </span>

              <span className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 font-poppins text-[9px] font-semibold text-white/40">
                Family Friendly
              </span>

              <span className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 font-poppins text-[9px] font-semibold text-white/40">
                Fast Delivery
              </span>
            </div>
          </div>

          {/* ==================================================
              QUICK LINKS
          =================================================== */}
          <div className="lg:col-span-2">
            <h3 className="font-poppins text-xs font-extrabold uppercase tracking-[0.17em] text-white">
              Quick Links
            </h3>

            <div className="mt-5 space-y-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="
                    group
                    flex
                    items-center
                    gap-2
                    py-1
                    font-poppins
                    text-sm
                    text-white/45
                    transition
                    hover:text-white
                  "
                >
                  <span className="h-1 w-1 rounded-full bg-[#c8922a]/40 transition group-hover:bg-[#ed1c24]" />

                  <span className="transition group-hover:translate-x-0.5">
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* ==================================================
              CUSTOMER
          =================================================== */}
          <div className="lg:col-span-2">
            <h3 className="font-poppins text-xs font-extrabold uppercase tracking-[0.17em] text-white">
              Customer
            </h3>

            <div className="mt-5 space-y-2">
              {customerLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="
                    group
                    flex
                    items-center
                    gap-2
                    py-1
                    font-poppins
                    text-sm
                    text-white/45
                    transition
                    hover:text-white
                  "
                >
                  <span className="h-1 w-1 rounded-full bg-[#c8922a]/40 transition group-hover:bg-[#ed1c24]" />

                  <span className="transition group-hover:translate-x-0.5">
                    {link.label}
                  </span>
                </Link>
              ))}

              <Link
                to="/reservation"
                className="
                  group
                  flex
                  items-center
                  gap-2
                  py-1
                  font-poppins
                  text-sm
                  text-white/45
                  transition
                  hover:text-white
                "
              >
                <span className="h-1 w-1 rounded-full bg-[#c8922a]/40 transition group-hover:bg-[#ed1c24]" />

                <span className="transition group-hover:translate-x-0.5">
                  Reservations
                </span>
              </Link>
            </div>
          </div>

          {/* ==================================================
              CONTACT
          =================================================== */}
          <div className="lg:col-span-4">
            <h3 className="font-poppins text-xs font-extrabold uppercase tracking-[0.17em] text-white">
              Get In Touch
            </h3>

            <div className="mt-5 space-y-3">
              {/* Phone */}
              <a
                href={`tel:${BRAND.phone}`}
                className="
                  group
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-white/7
                  bg-white/[0.025]
                  p-3
                  transition
                  hover:border-[#ed1c24]/25
                  hover:bg-white/[0.05]
                "
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ed1c24]/10 text-[#ed1c24]">
                  <Phone size={15} />
                </span>

                <div className="min-w-0">
                  <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.15em] text-white/25">
                    Call Us
                  </p>

                  <p className="mt-0.5 truncate font-poppins text-xs font-semibold text-white/75 transition group-hover:text-white">
                    {BRAND.phone}
                  </p>
                </div>

                <ArrowUpRight
                  size={14}
                  className="ml-auto text-white/20 transition group-hover:text-[#ed1c24]"
                />
              </a>

              {/* Email */}
              <a
                href={`mailto:${BRAND.email}`}
                className="
                  group
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-white/7
                  bg-white/[0.025]
                  p-3
                  transition
                  hover:border-[#ed1c24]/25
                  hover:bg-white/[0.05]
                "
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#c8922a]/10 text-[#c8922a]">
                  <Mail size={15} />
                </span>

                <div className="min-w-0">
                  <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.15em] text-white/25">
                    Email
                  </p>

                  <p className="mt-0.5 truncate font-poppins text-xs font-semibold text-white/75 transition group-hover:text-white">
                    {BRAND.email}
                  </p>
                </div>

                <ArrowUpRight
                  size={14}
                  className="ml-auto text-white/20 transition group-hover:text-[#c8922a]"
                />
              </a>

              {/* Location */}
              <div className="flex items-start gap-3 rounded-xl border border-white/7 bg-white/[0.025] p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#c8922a]/10 text-[#c8922a]">
                  <MapPin size={15} />
                </span>

                <div>
                  <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.15em] text-white/25">
                    Visit Us
                  </p>

                  <p className="mt-0.5 font-poppins text-xs font-medium leading-5 text-white/65">
                    23-B MM Alam Road,
                    <br />
                    Gulberg III, Lahore
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-3 rounded-xl border border-white/7 bg-white/[0.025] p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ed1c24]/10 text-[#ed1c24]">
                  <Clock size={15} />
                </span>

                <div>
                  <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.15em] text-white/25">
                    Opening Hours
                  </p>

                  <p className="mt-0.5 font-poppins text-xs font-medium leading-5 text-white/65">
                    Mon – Sun: 12 PM – 1 AM
                    <br />
                    Fri – Sat: 11 AM – 2 AM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ======================================================
            NEWSLETTER
        ======================================================= */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-white/8 bg-white/[0.035] p-5 sm:p-6 lg:mt-16 lg:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f2b705]" />

                <span className="font-poppins text-[9px] font-bold uppercase tracking-[0.2em] text-[#d6a43c]">
                  Stay Updated
                </span>
              </div>

              <h3 className="mt-2 font-poppins text-xl font-extrabold tracking-[-0.3px] text-white sm:text-2xl">
                Get offers &amp; exclusive deals
              </h3>

              <p className="mt-2 font-poppins text-xs leading-5 text-white/40">
                Subscribe to receive our latest deals, new menu items
                and special restaurant updates.
              </p>
            </div>

            <div className="w-full max-w-xl">
              {subscribed ? (
                <div className="flex items-center gap-3 rounded-xl border border-emerald-400/15 bg-emerald-400/8 px-4 py-3.5">
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-emerald-400"
                  />

                  <div>
                    <p className="font-poppins text-xs font-bold text-white">
                      You're subscribed!
                    </p>

                    <p className="mt-0.5 font-poppins text-[10px] text-white/40">
                      Thank you for joining Lahori Darbar.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col gap-2 sm:flex-row"
                >
                  <div className="flex flex-1 items-center rounded-xl border border-white/10 bg-white/[0.04] px-3.5 transition focus-within:border-[#ed1c24]/50">
                    <Mail
                      size={15}
                      className="shrink-0 text-white/25"
                    />

                    <input
                      type="email"
                      value={email}
                      onChange={(event) =>
                        setEmail(event.target.value)
                      }
                      placeholder="Enter your email address"
                      required
                      aria-label="Subscribe to newsletter"
                      className="
                        min-w-0
                        flex-1
                        bg-transparent
                        px-3
                        py-3
                        font-poppins
                        text-xs
                        font-medium
                        text-white
                        outline-none
                        placeholder:text-white/25
                      "
                    />
                  </div>

                  <button
                    type="submit"
                    className="
                      flex
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      bg-[#ed1c24]
                      px-5
                      py-3
                      font-poppins
                      text-xs
                      font-extrabold
                      text-white
                      transition
                      hover:bg-[#c91017]
                      hover:shadow-[0_8px_20px_rgba(237,28,36,0.25)]
                      active:scale-[0.98]
                    "
                  >
                    <Send size={14} />
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* ======================================================
            TRUST STRIP
        ======================================================= */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/7 bg-white/[0.025] px-4 py-3 text-center">
            <p className="font-poppins text-xs font-bold text-white/75">
              Fresh Every Day
            </p>

            <p className="mt-1 font-poppins text-[9px] text-white/30">
              Quality ingredients, authentic taste
            </p>
          </div>

          <div className="rounded-xl border border-white/7 bg-white/[0.025] px-4 py-3 text-center">
            <p className="font-poppins text-xs font-bold text-white/75">
              Fast &amp; Reliable
            </p>

            <p className="mt-1 font-poppins text-[9px] text-white/30">
              Quick ordering and delivery
            </p>
          </div>

          <div className="rounded-xl border border-white/7 bg-white/[0.025] px-4 py-3 text-center">
            <p className="font-poppins text-xs font-bold text-white/75">
              Made With Care
            </p>

            <p className="mt-1 font-poppins text-[9px] text-white/30">
              Crafted for your dining experience
            </p>
          </div>
        </div>
      </div>

      {/* ======================================================
          BOTTOM BAR
      ======================================================= */}
      <div className="relative border-t border-white/8">
        <div className="mx-auto max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-poppins text-[10px] font-medium text-white/30">
              © {year} Lahori Darbar. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/privacy"
                className="font-poppins text-[10px] font-medium text-white/30 transition hover:text-white"
              >
                Privacy Policy
              </Link>

              <span className="h-3 w-px bg-white/10" />

              <Link
                to="/terms"
                className="font-poppins text-[10px] font-medium text-white/30 transition hover:text-white"
              >
                Terms &amp; Conditions
              </Link>

              <span className="h-3 w-px bg-white/10" />

              <span className="font-poppins text-[10px] font-medium text-white/25">
                Crafted with care
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;