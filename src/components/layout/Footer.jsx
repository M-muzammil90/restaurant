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
  ShieldCheck,
  Truck,
  UtensilsCrossed,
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
  { label: "Deals & Combos", to: "/deals" },
  { label: "About Us", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact Us", to: "/contact" },
];

const customerLinks = [
  { label: "My Account", to: "/profile" },
  { label: "Track Orders", to: "/profile/orders" },
  { label: "Table Reservation", to: "/reservation" },
  { label: "Saved Wishlist", to: "/profile/wishlist" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms of Service", to: "/terms" },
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
      className="relative overflow-hidden bg-[#0f0907] text-white"
      aria-label="Site footer"
    >
      {/* DECORATIVE LIGHTING ACCENTS */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#ed1c24]/10 blur-[120px]" />
        <div className="absolute right-[-100px] top-1/3 h-96 w-96 rounded-full bg-[#c8922a]/10 blur-[130px]" />
      </div>

      {/* TOP ANNOUNCEMENT / STATUS BAR */}
      <div className="relative border-b border-white/10 bg-black/30 backdrop-blur-md">
        <div className="mx-auto max-w-[1400px] px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <p className="font-poppins text-xs font-medium text-white/70">
                Order Online for Instant Delivery & Takeaway
              </p>
            </div>

            <div className="flex items-center gap-2 font-poppins text-xs font-semibold text-amber-400">
              <Clock size={14} className="text-amber-400" />
              <span>Kitchen Hours: 11:00 AM – 01:00 AM</span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN FOOTER CONTENT */}
      <div className="relative mx-auto max-w-[1400px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          
          {/* BRAND COLUMN */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              to="/"
              className="group inline-flex items-center gap-3.5"
              aria-label="Lahori Darbar Home"
            >
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ed1c24] font-poppins text-lg font-black text-white shadow-lg shadow-[#ed1c24]/30 transition-transform duration-300 group-hover:scale-105">
                LD
              </div>
              <div>
                <h2 className="font-poppins text-2xl font-black tracking-tight text-white">
                  Lahori Darbar
                </h2>
                <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.25em] text-amber-400">
                  Authentic Cuisine
                </p>
              </div>
            </Link>

            <p className="mt-4 max-w-sm font-poppins text-xs leading-relaxed text-gray-400 sm:text-sm">
              {BRAND?.description ||
                "Serving rich, traditional Pakistani culinary heritage with fresh ingredients and extraordinary taste."}
            </p>

            {/* SOCIAL ICONS */}
            <div className="mt-6">
              <p className="mb-3 font-poppins text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                Connect With Us
              </p>
              <div className="flex items-center gap-2.5">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#ed1c24] hover:bg-[#ed1c24] hover:text-white hover:shadow-lg hover:shadow-[#ed1c24]/30"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="lg:col-span-2">
            <h3 className="font-poppins text-xs font-extrabold uppercase tracking-[0.18em] text-white">
              Quick Explore
            </h3>
            <ul className="mt-5 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 font-poppins text-xs text-gray-400 transition-colors duration-200 hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400/40 transition-colors group-hover:bg-[#ed1c24]" />
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CUSTOMER CARE */}
          <div className="lg:col-span-2">
            <h3 className="font-poppins text-xs font-extrabold uppercase tracking-[0.18em] text-white">
              Customer Support
            </h3>
            <ul className="mt-5 space-y-2.5">
              {customerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 font-poppins text-xs text-gray-400 transition-colors duration-200 hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400/40 transition-colors group-hover:bg-[#ed1c24]" />
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* GET IN TOUCH */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h3 className="font-poppins text-xs font-extrabold uppercase tracking-[0.18em] text-white">
              Get In Touch
            </h3>

            <div className="mt-5 space-y-3">
              {/* Phone */}
              <a
                href={`tel:${BRAND?.phone || "03138318499"}`}
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 transition-all duration-300 hover:border-[#ed1c24]/50 hover:bg-white/[0.08]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ed1c24]/10 text-[#ed1c24]">
                    <Phone size={16} />
                  </div>
                  <div>
                    <p className="font-poppins text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      Direct Helpline
                    </p>
                    <p className="font-poppins text-xs font-bold text-white group-hover:text-[#ed1c24]">
                      {BRAND?.phone || "0313 8318499"}
                    </p>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-gray-500 group-hover:text-[#ed1c24]" />
              </a>

              {/* Email */}
              <a
                href={`mailto:${BRAND?.email || "info@lahoridarbar.com"}`}
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 transition-all duration-300 hover:border-amber-400/50 hover:bg-white/[0.08]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-amber-400">
                    <Mail size={16} />
                  </div>
                  <div>
                    <p className="font-poppins text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      Email Address
                    </p>
                    <p className="font-poppins text-xs font-bold text-white group-hover:text-amber-400">
                      {BRAND?.email || "m.muzammil.dev4991@gmail.com"}
                    </p>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-gray-500 group-hover:text-amber-400" />
              </a>

              {/* Address */}
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gray-300">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="font-poppins text-[9px] font-bold uppercase tracking-wider text-gray-400">
                    Restaurant Location
                  </p>
                  <p className="mt-0.5 font-poppins text-xs leading-relaxed text-gray-300">
                    23-B MM Alam Road, Gulberg III, Lahore, Pakistan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* NEWSLETTER BANNER */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-gradient-to-r from-white/5 via-white/[0.07] to-white/5 p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#ed1c24]/10 px-3 py-1 border border-[#ed1c24]/20">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ed1c24]" />
                <span className="font-poppins text-[10px] font-extrabold uppercase tracking-widest text-[#ed1c24]">
                  VIP Offers & Discounts
                </span>
              </div>
              <h3 className="mt-2.5 font-poppins text-xl font-extrabold text-white sm:text-2xl">
                Subscribe to get deal alerts directly
              </h3>
              <p className="mt-1 font-poppins text-xs text-gray-400">
                Get exclusive discount promo codes and new menu announcements.
              </p>
            </div>

            <div className="w-full max-w-md">
              {subscribed ? (
                <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3.5 text-emerald-400">
                  <CheckCircle2 size={18} className="shrink-0" />
                  <p className="font-poppins text-xs font-bold">
                    Subscribed successfully! Check your inbox soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5 sm:flex-row">
                  <div className="flex flex-1 items-center rounded-xl border border-white/15 bg-black/40 px-3.5 focus-within:border-[#ed1c24]">
                    <Mail size={15} className="shrink-0 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      required
                      className="w-full bg-transparent px-3 py-3 font-poppins text-xs font-medium text-white placeholder-gray-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ed1c24] px-6 py-3 font-poppins text-xs font-extrabold text-white shadow-lg shadow-[#ed1c24]/30 transition-all duration-300 hover:bg-[#c91017] active:scale-95"
                  >
                    <Send size={14} />
                    <span>Join Now</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* TRUST BADGES STRIP */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
            <UtensilsCrossed size={18} className="text-amber-400" />
            <div>
              <p className="font-poppins text-xs font-bold text-white">100% Fresh & Authentic</p>
              <p className="font-poppins text-[10px] text-gray-500">Prepared fresh upon order</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
            <Truck size={18} className="text-[#ed1c24]" />
            <div>
              <p className="font-poppins text-xs font-bold text-white">Express Hot Delivery</p>
              <p className="font-poppins text-[10px] text-gray-500">Sealed insulation packing</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
            <ShieldCheck size={18} className="text-emerald-400" />
            <div>
              <p className="font-poppins text-xs font-bold text-white">Hygiene Certified</p>
              <p className="font-poppins text-[10px] text-gray-500">Strict safety standards</p>
            </div>
          </div>
        </div>
      </div>

      {/* COPYRIGHT BOTTOM STRIP */}
      <div className="relative border-t border-white/10 bg-black/50 py-5">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <p className="font-poppins text-xs text-gray-500">
              © {year} <span className="font-bold text-white">Lahori Darbar</span>. All rights reserved.
            </p>

            <div className="flex items-center gap-1.5 font-poppins text-xs text-gray-500">
              <span>Crafted with</span>
              <Heart size={13} className="fill-[#ed1c24] text-[#ed1c24]" />
              <span>for food lovers</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;