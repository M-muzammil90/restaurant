import { useEffect, useRef, useState } from "react";
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  User,
  LogOut,
  ChevronDown,
  Heart,
  Phone,
  Clock,
  Utensils,
  Star,
  MapPin,
  ChevronRight,
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { NAV_LINKS } from "../../constants";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);

  const { itemCount } = useCart();
  const { user, logout, isAuthenticated } = useAuth();

  const navigate = useNavigate();
  const profileRef = useRef(null);

  /* ==========================================================
     SCROLL
  ========================================================== */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* ==========================================================
     CLOSE PROFILE WHEN CLICKING OUTSIDE
  ========================================================== */
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  /* ==========================================================
     LOCK BODY SCROLL
  ========================================================== */
  useEffect(() => {
    if (menuOpen || searchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  /* ==========================================================
     ESC KEY
  ========================================================== */
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
        setProfileOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  /* ==========================================================
     SEARCH
  ========================================================== */
  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    navigate(`/menu?q=${encodeURIComponent(query)}`);

    setSearchQuery("");
    setSearchOpen(false);
  };

  /* ==========================================================
     MOBILE MENU CLOSE
  ========================================================== */
  const closeMobileMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* ======================================================
          TOP INFO BAR
      ======================================================= */}
      <div
        className={`
          hidden
          lg:block
          fixed
          left-0
          right-0
          top-0
          z-[110]
          transition-all
          duration-300
          ${
            scrolled
              ? "-translate-y-full opacity-0 pointer-events-none"
              : "translate-y-0 opacity-100"
          }
        `}
      >
        <div className="border-b border-[#7d1a1f]/20 bg-[#8f1117]">
          <div className="mx-auto flex h-9 max-w-[1500px] items-center justify-between px-6 xl:px-8">
            {/* Left */}
            <div className="flex items-center gap-6 text-[11px] font-medium text-white/80">
              <span className="flex items-center gap-1.5">
                <Utensils
                  size={12}
                  className="text-[#f2b705]"
                />
                Authentic Pakistani Cuisine
              </span>

              <span className="h-3 w-px bg-white/15" />

              <span className="flex items-center gap-1.5">
                <Clock
                  size={12}
                  className="text-[#f2b705]"
                />
                Open Daily • 11:00 AM – 12:00 AM
              </span>
            </div>

            {/* Right */}
            <div className="flex items-center gap-5 text-[11px] font-medium text-white/80">
              <span className="flex items-center gap-1">
                <Star
                  size={12}
                  className="fill-[#f2b705] text-[#f2b705]"
                />
                <Star
                  size={12}
                  className="fill-[#f2b705] text-[#f2b705]"
                />
                <Star
                  size={12}
                  className="fill-[#f2b705] text-[#f2b705]"
                />
                <Star
                  size={12}
                  className="fill-[#f2b705] text-[#f2b705]"
                />
                <Star
                  size={12}
                  className="text-white/30"
                />
                <span className="ml-1 text-white/85">
                  4.8 / 5
                </span>
              </span>

              <span className="h-3 w-px bg-white/15" />

              <a
                href="tel:111666111"
                className="flex items-center gap-1.5 transition hover:text-[#f2b705]"
              >
                <Phone size={12} />
                111-666-111
              </a>

              <span className="h-3 w-px bg-white/15" />

              <span className="flex items-center gap-1.5">
                <MapPin size={12} />
                Gulberg, Lahore
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          MAIN NAVBAR
      ======================================================= */}
      <header
        className={`
          fixed
          left-0
          right-0
          z-[100]
          transition-all
          duration-300
          ${
            scrolled
              ? "top-0 border-b border-gray-200/80 bg-white/95 shadow-[0_4px_24px_rgba(0,0,0,0.08)] backdrop-blur-xl lg:h-[76px]"
              : "top-0 bg-white lg:top-9 lg:h-[84px]"
          }
        `}
      >
        <div className="mx-auto h-full max-w-[1500px] px-4 sm:px-6 lg:px-8">
          <div className="flex h-full items-center justify-between gap-5">
            {/* ==================================================
                LOGO
            =================================================== */}
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="group flex shrink-0 items-center gap-2.5"
            >
              <div className="relative">
                <div
                  className="
                    absolute
                    inset-0
                    rounded-[14px]
                    bg-[#ed1c24]/20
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
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-[13px]
                    bg-[#ed1c24]
                    shadow-[0_7px_18px_rgba(237,28,36,0.22)]
                    transition
                    duration-300
                    group-hover:scale-105
                  "
                >
                  <span className="font-poppins text-sm font-black tracking-tight text-white">
                    LD
                  </span>
                </div>
              </div>

              <div className="hidden sm:block">
                <p className="font-poppins text-[17px] font-extrabold leading-none tracking-[-0.3px] text-[#171717]">
                  Lahori Darbar
                </p>

                <span className="mt-1 block font-poppins text-[8px] font-semibold uppercase tracking-[0.23em] text-[#c8922a]">
                  Premium Dining
                </span>
              </div>
            </Link>

            {/* ==================================================
                DESKTOP NAV
            =================================================== */}
            <nav className="hidden items-center lg:flex">
              <div className="flex items-center rounded-2xl border border-gray-100 bg-[#fafafa] p-1">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === "/"}
                    className={({ isActive }) =>
                      `
                        relative
                        rounded-xl
                        px-3.5
                        py-2.5
                        font-poppins
                        text-[12px]
                        font-semibold
                        transition-all
                        duration-200
                        xl:px-4
                        ${
                          isActive
                            ? "bg-white text-[#ed1c24] shadow-sm"
                            : "text-gray-600 hover:bg-white hover:text-[#ed1c24]"
                        }
                      `
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </nav>

            {/* ==================================================
                ACTIONS
            =================================================== */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-xl
                  text-gray-600
                  transition
                  hover:bg-[#fff5f5]
                  hover:text-[#ed1c24]
                "
                aria-label="Search"
              >
                <Search size={19} />
              </button>

              {/* Wishlist */}
              <Link
                to="/profile/wishlist"
                className="
                  hidden
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-xl
                  text-gray-600
                  transition
                  hover:bg-[#fff5f5]
                  hover:text-[#ed1c24]
                  md:flex
                "
                aria-label="Wishlist"
              >
                <Heart size={19} />
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="
                  relative
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-xl
                  text-gray-600
                  transition
                  hover:bg-[#fff5f5]
                  hover:text-[#ed1c24]
                "
                aria-label="Shopping cart"
              >
                <ShoppingCart size={19} />

                {itemCount > 0 && (
                  <span
                    className="
                      absolute
                      -right-1
                      -top-1
                      flex
                      min-h-[18px]
                      min-w-[18px]
                      items-center
                      justify-center
                      rounded-full
                      bg-[#ed1c24]
                      px-1
                      font-poppins
                      text-[9px]
                      font-bold
                      text-white
                      shadow-md
                    "
                  >
                    {itemCount > 99 ? "99+" : itemCount}
                  </span>
                )}
              </Link>

              {/* Profile */}
              {isAuthenticated ? (
                <div
                  className="relative hidden md:block"
                  ref={profileRef}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setProfileOpen((prev) => !prev)
                    }
                    className="
                      flex
                      items-center
                      gap-2
                      rounded-xl
                      px-2
                      py-1.5
                      transition
                      hover:bg-gray-50
                    "
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fff1f1] text-sm font-bold text-[#ed1c24]">
                      {user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>

                    <div className="hidden xl:block text-left">
                      <p className="max-w-[90px] truncate font-poppins text-xs font-bold text-[#171717]">
                        {user?.name?.split(" ")[0]}
                      </p>

                      <span className="font-poppins text-[9px] font-medium text-gray-400">
                        My Account
                      </span>
                    </div>

                    <ChevronDown
                      size={14}
                      className={`
                        text-gray-400
                        transition-transform
                        ${
                          profileOpen
                            ? "rotate-180"
                            : ""
                        }
                      `}
                    />
                  </button>

                  {/* Profile Dropdown */}
                  {profileOpen && (
                    <div
                      className="
                        absolute
                        right-0
                        top-[calc(100%+10px)]
                        w-64
                        overflow-hidden
                        rounded-2xl
                        border
                        border-gray-100
                        bg-white
                        shadow-[0_16px_50px_rgba(0,0,0,0.14)]
                      "
                    >
                      <div className="border-b border-gray-100 px-5 py-4">
                        <p className="font-poppins text-sm font-bold text-[#171717]">
                          {user?.name}
                        </p>

                        <p className="mt-0.5 truncate font-poppins text-[10px] text-gray-400">
                          {user?.email}
                        </p>
                      </div>

                      <div className="p-2">
                        {[
                          {
                            to: "/profile",
                            label: "My Profile",
                            icon: User,
                          },
                          {
                            to: "/profile/orders",
                            label: "My Orders",
                            icon: ShoppingCart,
                          },
                          {
                            to: "/profile/reservations",
                            label: "Reservations",
                            icon: Clock,
                          },
                          {
                            to: "/profile/wishlist",
                            label: "Wishlist",
                            icon: Heart,
                          },
                        ].map((item) => {
                          const Icon = item.icon;

                          return (
                            <Link
                              key={item.to}
                              to={item.to}
                              onClick={() =>
                                setProfileOpen(false)
                              }
                              className="
                                flex
                                items-center
                                gap-3
                                rounded-xl
                                px-3
                                py-2.5
                                font-poppins
                                text-xs
                                font-semibold
                                text-gray-600
                                transition
                                hover:bg-[#fff5f5]
                                hover:text-[#ed1c24]
                              "
                            >
                              <Icon size={15} />
                              {item.label}
                            </Link>
                          );
                        })}
                      </div>

                      <div className="border-t border-gray-100 p-2">
                        <button
                          type="button"
                          onClick={() => {
                            logout();
                            setProfileOpen(false);
                          }}
                          className="
                            flex
                            w-full
                            items-center
                            gap-3
                            rounded-xl
                            px-3
                            py-2.5
                            font-poppins
                            text-xs
                            font-semibold
                            text-red-500
                            transition
                            hover:bg-red-50
                          "
                        >
                          <LogOut size={15} />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="
                    hidden
                    items-center
                    gap-2
                    rounded-xl
                    px-3
                    py-2.5
                    font-poppins
                    text-xs
                    font-bold
                    text-gray-700
                    transition
                    hover:bg-[#fff5f5]
                    hover:text-[#ed1c24]
                    md:flex
                  "
                >
                  <User size={17} />
                  Login
                </Link>
              )}

              {/* Order */}
              <button
                type="button"
                onClick={() => navigate("/menu")}
                className="
                  hidden
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#ed1c24]
                  px-5
                  py-2.5
                  font-poppins
                  text-xs
                  font-extrabold
                  text-white
                  shadow-[0_7px_18px_rgba(237,28,36,0.22)]
                  transition-all
                  duration-200
                  hover:bg-[#c91017]
                  hover:shadow-[0_10px_24px_rgba(237,28,36,0.28)]
                  active:scale-[0.98]
                  lg:flex
                "
              >
                Order Now
              </button>

              {/* Mobile Menu */}
              <button
                type="button"
                onClick={() =>
                  setMenuOpen((prev) => !prev)
                }
                className="
                  ml-1
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-xl
                  text-gray-700
                  transition
                  hover:bg-gray-100
                  lg:hidden
                "
                aria-label="Open menu"
              >
                {menuOpen ? (
                  <X size={22} />
                ) : (
                  <Menu size={22} />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ======================================================
          MOBILE DRAWER
      ======================================================= */}
      {menuOpen && (
        <div className="fixed inset-0 z-[130] lg:hidden">
          {/* Overlay */}
          <button
            type="button"
            className="absolute inset-0 bg-black/45 backdrop-blur-sm"
            onClick={closeMobileMenu}
            aria-label="Close menu"
          />

          {/* Drawer */}
          <aside
            className="
              animate-slide-in-right
              absolute
              right-0
              top-0
              flex
              h-full
              w-[88%]
              max-w-[390px]
              flex-col
              overflow-y-auto
              bg-white
              shadow-2xl
            "
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <Link
                to="/"
                onClick={closeMobileMenu}
                className="flex items-center gap-2.5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ed1c24]">
                  <span className="font-poppins text-sm font-black text-white">
                    LD
                  </span>
                </div>

                <div>
                  <p className="font-poppins text-sm font-extrabold text-[#171717]">
                    Lahori Darbar
                  </p>
                  <span className="font-poppins text-[8px] font-bold uppercase tracking-[0.2em] text-[#c8922a]">
                    Premium Dining
                  </span>
                </div>
              </Link>

              <button
                type="button"
                onClick={closeMobileMenu}
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-xl
                  bg-gray-50
                  text-gray-600
                  transition
                  hover:bg-[#fff5f5]
                  hover:text-[#ed1c24]
                "
              >
                <X size={20} />
              </button>
            </div>

            {/* User */}
            <div className="border-b border-gray-100 px-5 py-5">
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fff1f1] text-lg font-black text-[#ed1c24]">
                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate font-poppins text-sm font-bold text-[#171717]">
                      {user?.name}
                    </p>

                    <p className="truncate font-poppins text-[10px] text-gray-400">
                      {user?.email}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="
                      rounded-xl
                      border
                      border-gray-200
                      px-4
                      py-3
                      text-center
                      font-poppins
                      text-xs
                      font-bold
                      text-gray-700
                    "
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMobileMenu}
                    className="
                      rounded-xl
                      bg-[#ed1c24]
                      px-4
                      py-3
                      text-center
                      font-poppins
                      text-xs
                      font-bold
                      text-white
                    "
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Links */}
            <nav className="flex-1 px-3 py-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `
                      mb-1
                      flex
                      items-center
                      justify-between
                      rounded-xl
                      px-4
                      py-3.5
                      font-poppins
                      text-sm
                      font-semibold
                      transition
                      ${
                        isActive
                          ? "bg-[#fff1f1] text-[#ed1c24]"
                          : "text-gray-700 hover:bg-gray-50"
                      }
                    `
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>

                      <ChevronRight
                        size={16}
                        className={
                          isActive
                            ? "text-[#ed1c24]"
                            : "text-gray-300"
                        }
                      />
                    </>
                  )}
                </NavLink>
              ))}

              {/* Extra links */}
              <Link
                to="/profile/wishlist"
                onClick={closeMobileMenu}
                className="
                  flex
                  items-center
                  justify-between
                  rounded-xl
                  px-4
                  py-3.5
                  font-poppins
                  text-sm
                  font-semibold
                  text-gray-700
                  transition
                  hover:bg-gray-50
                "
              >
                <span className="flex items-center gap-3">
                  <Heart size={17} />
                  Wishlist
                </span>

                <ChevronRight
                  size={16}
                  className="text-gray-300"
                />
              </Link>

              <Link
                to="/cart"
                onClick={closeMobileMenu}
                className="
                  flex
                  items-center
                  justify-between
                  rounded-xl
                  px-4
                  py-3.5
                  font-poppins
                  text-sm
                  font-semibold
                  text-gray-700
                  transition
                  hover:bg-gray-50
                "
              >
                <span className="flex items-center gap-3">
                  <ShoppingCart size={17} />
                  Cart
                </span>

                {itemCount > 0 && (
                  <span className="rounded-full bg-[#ed1c24] px-2 py-0.5 font-poppins text-[9px] font-bold text-white">
                    {itemCount > 99 ? "99+" : itemCount}
                  </span>
                )}
              </Link>
            </nav>

            {/* Info */}
            <div className="border-t border-gray-100 bg-[#fafafa] px-5 py-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-poppins text-[10px] font-medium text-gray-500">
                  <Clock
                    size={12}
                    className="text-[#c8922a]"
                  />
                  Open Daily
                </span>

                <a
                  href="tel:111666111"
                  className="flex items-center gap-1.5 font-poppins text-[10px] font-medium text-gray-500"
                >
                  <Phone
                    size={12}
                    className="text-[#c8922a]"
                  />
                  111-666-111
                </a>
              </div>
            </div>

            {/* CTA */}
            <div className="space-y-2.5 border-t border-gray-100 p-5">
              <Link
                to="/menu"
                onClick={closeMobileMenu}
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#ed1c24]
                  py-3.5
                  font-poppins
                  text-xs
                  font-extrabold
                  text-white
                  shadow-[0_8px_20px_rgba(237,28,36,0.2)]
                "
              >
                Order Online
              </Link>

              <Link
                to="/reservation"
                onClick={closeMobileMenu}
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-gray-200
                  py-3.5
                  font-poppins
                  text-xs
                  font-bold
                  text-gray-700
                "
              >
                Reserve a Table
              </Link>

              {isAuthenticated && (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    closeMobileMenu();
                  }}
                  className="
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    py-3
                    font-poppins
                    text-xs
                    font-bold
                    text-red-500
                    transition
                    hover:bg-red-50
                  "
                >
                  <LogOut size={14} />
                  Sign Out
                </button>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* ======================================================
          SEARCH OVERLAY
      ======================================================= */}
      {searchOpen && (
        <div className="fixed inset-0 z-[200]">
          {/* Overlay */}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-[#171717]/60 backdrop-blur-md"
            aria-label="Close search"
          />

          {/* Search box */}
          <div className="relative mx-auto w-full max-w-2xl px-4 pt-24 sm:pt-28">
            <form
              onSubmit={handleSearch}
              className="
                animate-scale-in
                overflow-hidden
                rounded-2xl
                border
                border-gray-100
                bg-white
                p-2
                shadow-[0_24px_80px_rgba(0,0,0,0.22)]
              "
            >
              <div className="flex items-center gap-2">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                  <Search size={19} />
                </div>

                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                  placeholder="Search burgers, deals, rolls..."
                  className="
                    min-w-0
                    flex-1
                    bg-transparent
                    px-1
                    font-poppins
                    text-sm
                    font-medium
                    text-[#171717]
                    outline-none
                    placeholder:text-gray-400
                  "
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-lg
                      text-gray-400
                      transition
                      hover:bg-gray-100
                      hover:text-gray-700
                    "
                  >
                    <X size={16} />
                  </button>
                )}

                <button
                  type="submit"
                  className="
                    hidden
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
                    sm:block
                  "
                >
                  Search
                </button>
              </div>
            </form>

            {/* Popular Searches */}
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
              <p className="mb-3 font-poppins text-[10px] font-bold uppercase tracking-[0.15em] text-white/50">
                Popular Searches
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "Burgers",
                  "Deals",
                  "Rolls",
                  "Wings",
                  "Shakes",
                ].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setSearchQuery(term);
                      navigate(
                        `/menu?q=${encodeURIComponent(term)}`
                      );
                      setSearchOpen(false);
                      setSearchQuery("");
                    }}
                    className="
                      rounded-full
                      border
                      border-white/15
                      bg-white/10
                      px-3
                      py-1.5
                      font-poppins
                      text-[10px]
                      font-semibold
                      text-white/80
                      transition
                      hover:bg-white
                      hover:text-[#ed1c24]
                    "
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;