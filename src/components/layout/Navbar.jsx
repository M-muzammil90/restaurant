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

// Login Popup
import Login from "../../pages/Auth/Login";


const Navbar = () => {
  /* ==========================================================
     STATES
  ========================================================== */

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  /* ==========================================================
     CONTEXT
  ========================================================== */

  const { itemCount } = useCart();

  const {
    user,
    logout,
    isAuthenticated,
  } = useAuth();

  /* ==========================================================
     ROUTER
  ========================================================== */

  const navigate = useNavigate();

  const profileRef = useRef(null);

  /* ==========================================================
     SCROLL
  ========================================================== */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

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

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  /* ==========================================================
     LOCK BODY SCROLL
  ========================================================== */

  useEffect(() => {
    if (menuOpen || searchOpen || loginOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen, loginOpen]);

  /* ==========================================================
     ESC KEY
  ========================================================== */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
        setProfileOpen(false);
        setLoginOpen(false);
      }
    };

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  /* ==========================================================
     SEARCH
  ========================================================== */

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    navigate(
      `/menu?q=${encodeURIComponent(query)}`
    );

    setSearchQuery("");
    setSearchOpen(false);
  };

  /* ==========================================================
     MOBILE MENU CLOSE
  ========================================================== */

  const closeMobileMenu = () => {
    setMenuOpen(false);
  };

  /* ==========================================================
     OPEN LOGIN
  ========================================================== */

  const openLogin = () => {
    setMenuOpen(false);
    setProfileOpen(false);
    setLoginOpen(true);
  };

  /* ==========================================================
     CLOSE LOGIN
  ========================================================== */

  const closeLogin = () => {
    setLoginOpen(false);
  };

  /* ==========================================================
     LOGOUT
  ========================================================== */

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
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

            {/* LEFT */}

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

            {/* RIGHT */}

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

              {/* SEARCH */}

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

              {/* CART */}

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
                    {itemCount > 99
                      ? "99+"
                      : itemCount}
                  </span>
                )}
              </Link>

              {/* ==================================================
                  DESKTOP PROFILE / LOGIN
              =================================================== */}

              {isAuthenticated ? (

                <div
                  className="relative hidden md:block"
                  ref={profileRef}
                >

                  <button
                    type="button"
                    onClick={() =>
                      setProfileOpen(
                        (prev) => !prev
                      )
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
                      {user?.name
                        ?.charAt(0)
                        ?.toUpperCase() || "U"}
                    </div>

                    <div className="hidden text-left xl:block">

                      <p className="max-w-[90px] truncate font-poppins text-xs font-bold text-[#171717]">
                        {user?.name
                          ?.split(" ")[0] ||
                          "User"}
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

                  {/* PROFILE DROPDOWN */}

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
                        ].map((item) => {

                          const Icon =
                            item.icon;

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
                          onClick={handleLogout}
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

                /* LOGIN BUTTON */

                <button
                  type="button"
                  onClick={openLogin}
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
                </button>
              )}

              {/* ORDER NOW */}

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

              {/* MOBILE MENU BUTTON */}

              <button
                type="button"
                onClick={() =>
                  setMenuOpen(
                    (prev) => !prev
                  )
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

          {/* OVERLAY */}

          <button
            type="button"
            className="absolute inset-0 bg-black/45 backdrop-blur-sm"
            onClick={closeMobileMenu}
            aria-label="Close menu"
          />

          {/* DRAWER */}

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

            {/* DRAWER HEADER */}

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

            {/* USER */}

            <div className="border-b border-gray-100 px-5 py-5">

              {isAuthenticated ? (

                <div className="flex items-center gap-3">

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fff1f1] text-lg font-black text-[#ed1c24]">
                    {user?.name
                      ?.charAt(0)
                      ?.toUpperCase() || "U"}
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

                  {/* MOBILE LOGIN */}

                  <button
                    type="button"
                    onClick={openLogin}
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
                      transition
                      hover:border-[#ed1c24]
                      hover:text-[#ed1c24]
                    "
                  >
                    Login
                  </button>

                  {/* REGISTER */}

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
                      transition
                      hover:bg-[#c91017]
                    "
                  >
                    Register
                  </Link>

                </div>
              )}

            </div>

            {/* MOBILE LINKS */}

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
                      <span>
                        {link.label}
                      </span>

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

              {/* WISHLIST */}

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

              {/* CART */}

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
                    {itemCount > 99
                      ? "99+"
                      : itemCount}
                  </span>
                )}

              </Link>

            </nav>

            {/* INFO */}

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
                  onClick={handleLogout}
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
          LOGIN POPUP
      ======================================================= */}

      {loginOpen && (
  <Login
    isOpen={loginOpen}
    onClose={closeLogin}
  />
      )}

      {/* ======================================================
          SEARCH MODAL
      ======================================================= */}

      {searchOpen && (
        <div className="fixed inset-0 z-[9998] flex items-start justify-center bg-black/50 px-4 pt-24 backdrop-blur-sm">

          <div className="w-full max-w-xl rounded-2xl bg-white p-5 shadow-2xl">

            <div className="mb-4 flex items-center justify-between">

              <div>
                <h2 className="font-poppins text-lg font-extrabold text-[#171717]">
                  Search Menu
                </h2>

                <p className="mt-1 font-poppins text-xs text-gray-400">
                  Find your favorite food.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSearchOpen(false)
                }
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-[#ed1c24] hover:text-white"
              >
                <X size={17} />
              </button>

            </div>

            <form
              onSubmit={handleSearch}
              className="flex gap-2"
            >

              <div className="relative flex-1">

                <Search
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(
                      e.target.value
                    )
                  }
                  placeholder="Search burgers, deals, drinks..."
                  className="
                    h-12
                    w-full
                    rounded-xl
                    border
                    border-gray-200
                    bg-gray-50
                    pl-10
                    pr-4
                    font-poppins
                    text-sm
                    outline-none
                    transition
                    focus:border-[#ed1c24]
                    focus:bg-white
                    focus:ring-2
                    focus:ring-[#ed1c24]/10
                  "
                />

              </div>

              <button
                type="submit"
                className="
                  rounded-xl
                  bg-[#ed1c24]
                  px-6
                  font-poppins
                  text-xs
                  font-bold
                  text-white
                  transition
                  hover:bg-[#c91017]
                "
              >
                Search
              </button>

            </form>

          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;