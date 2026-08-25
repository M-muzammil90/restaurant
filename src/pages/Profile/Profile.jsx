import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  Edit3,
  Heart,
  LogOut,
  Mail,
  MapPin,
  Package,
  Phone,
  Save,
  ShieldCheck,
  ShoppingBag,
  User,
  X,
} from "lucide-react";

import Container from "../../components/common/Container";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { totalItems } = useCart();

  const [isEditing, setIsEditing] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [saved, setSaved] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });

  // =========================================================
  // AUTH CHECK
  // =========================================================
  if (!user) {
    return (
      <main className="min-h-screen bg-[#fffaf7] py-16">
        <Container>
          <div className="mx-auto flex min-h-[65vh] max-w-lg items-center justify-center">
            <div className="w-full rounded-[28px] border border-gray-100 bg-white p-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.06)] sm:p-10">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#fff1f1] text-[#ed1c24]">
                <User size={34} />
              </div>

              <h1 className="mt-6 font-poppins text-2xl font-black text-[#171717]">
                Login Required
              </h1>

              <p className="mx-auto mt-3 max-w-sm font-poppins text-sm leading-6 text-gray-400">
                Please login to access your profile, orders, wishlist and account settings.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ed1c24] px-6 py-3.5 font-poppins text-xs font-extrabold text-white shadow-[0_10px_25px_rgba(237,28,36,0.2)] transition hover:bg-[#c91017]"
                >
                  Login
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3.5 font-poppins text-xs font-extrabold text-gray-700 transition hover:border-[#ed1c24] hover:bg-[#fff5f5] hover:text-[#ed1c24]"
                >
                  Create Account
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </main>
    );
  }

  // =========================================================
  // HANDLERS
  // =========================================================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSaved(false);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const updatedUser = {
      ...user,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
    };

    localStorage.setItem("ld_user", JSON.stringify(updatedUser));
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
      setIsEditing(false);
    }, 1000);
  };

  const handleLogout = () => {
    logout();
    setShowLogoutModal(false);
    navigate("/login");
  };

  const userInitial = user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  return (
    <main className="min-h-screen bg-[#fffaf7] pb-20 mt-40">
      {/* =====================================================
          HERO / PROFILE HEADER
      ====================================================== */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-white">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#fff1f1] blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-orange-50 blur-3xl" />

        <Container>
          <div className="relative py-8 sm:py-10 lg:py-12">
            {/* Breadcrumb */}
            <div className="mb-6 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#ed1c24]" />
              <span className="font-poppins text-[10px] font-black uppercase tracking-[0.16em] text-[#ed1c24]">
                My Account
              </span>
              <ChevronRight size={12} className="text-gray-300" />
              <span className="font-poppins text-[10px] font-semibold text-gray-400">
                Profile
              </span>
            </div>

            {/* Profile Hero */}
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="relative shrink-0">
                  <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-[24px] bg-[#ed1c24] font-poppins text-3xl font-black text-white shadow-[0_12px_30px_rgba(237,28,36,0.2)] sm:h-24 sm:w-24 sm:text-4xl">
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      userInitial
                    )}
                  </div>
                  <span className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full border-4 border-white bg-emerald-500" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-poppins text-2xl font-black tracking-tight text-[#171717] sm:text-3xl">
                      {user.name || "Welcome"}
                    </h1>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-poppins text-[9px] font-black text-emerald-600">
                      <Check size={11} />
                      Active
                    </span>
                  </div>

                  <p className="mt-1 font-poppins text-xs text-gray-400 sm:text-sm">
                    {user.email}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <span className="flex items-center gap-1.5 font-poppins text-[10px] font-semibold text-gray-400">
                      <Phone size={12} />
                      {user.phone || "Phone not added"}
                    </span>
                    <span className="hidden h-3 w-px bg-gray-200 sm:block" />
                    <span className="flex items-center gap-1.5 font-poppins text-[10px] font-semibold text-gray-400">
                      <ShieldCheck size={12} />
                      Verified Account
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setFormData({
                    name: user.name || "",
                    email: user.email || "",
                    phone: user.phone || "",
                  });
                  setIsEditing(true);
                }}
                className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 font-poppins text-xs font-extrabold text-gray-700 shadow-sm transition hover:border-[#ed1c24] hover:bg-[#fff5f5] hover:text-[#ed1c24]"
              >
                <Edit3 size={15} />
                Edit Profile
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}
      <section className="py-7 sm:py-10 lg:py-12">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
            {/* LEFT COLUMN */}
            <div className="space-y-6">
              {/* Account Overview */}
              <section className="rounded-[26px] border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)] sm:p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-poppins text-base font-black text-[#171717]">
                      Account Overview
                    </h2>
                    <p className="mt-1 font-poppins text-[10px] text-gray-400">
                      Your account activity at a glance
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                    <User size={18} />
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <Link
                    to="/profile/orders"
                    className="group rounded-2xl border border-gray-100 bg-[#fafafa] p-4 transition hover:-translate-y-0.5 hover:border-[#ed1c24]/20 hover:bg-[#fff8f8]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                        <Package size={18} />
                      </div>
                      <ArrowRight
                        size={15}
                        className="text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-[#ed1c24]"
                      />
                    </div>
                    <p className="mt-4 font-poppins text-xl font-black text-[#171717]">0</p>
                    <p className="mt-1 font-poppins text-[10px] font-semibold text-gray-400">
                      Total Orders
                    </p>
                  </Link>

                  <Link
                    to="/wishlist"
                    className="group rounded-2xl border border-gray-100 bg-[#fafafa] p-4 transition hover:-translate-y-0.5 hover:border-pink-200 hover:bg-pink-50/40"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50 text-pink-500">
                        <Heart size={18} />
                      </div>
                      <ArrowRight
                        size={15}
                        className="text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-pink-500"
                      />
                    </div>
                    <p className="mt-4 font-poppins text-xl font-black text-[#171717]">—</p>
                    <p className="mt-1 font-poppins text-[10px] font-semibold text-gray-400">
                      Wishlist Items
                    </p>
                  </Link>

                  <Link
                    to="/cart"
                    className="group rounded-2xl border border-gray-100 bg-[#fafafa] p-4 transition hover:-translate-y-0.5 hover:border-orange-200 hover:bg-orange-50/40"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                        <ShoppingBag size={18} />
                      </div>
                      <ArrowRight
                        size={15}
                        className="text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-orange-500"
                      />
                    </div>
                    <p className="mt-4 font-poppins text-xl font-black text-[#171717]">
                      {totalItems || 0}
                    </p>
                    <p className="mt-1 font-poppins text-[10px] font-semibold text-gray-400">
                      Items in Cart
                    </p>
                  </Link>
                </div>
              </section>

              {/* Personal Information */}
              <section className="rounded-[26px] border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)] sm:p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-poppins text-base font-black text-[#171717]">
                      Personal Information
                    </h2>
                    <p className="mt-1 font-poppins text-[10px] text-gray-400">
                      Manage your personal details
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 text-gray-500 transition hover:bg-[#fff1f1] hover:text-[#ed1c24]"
                  >
                    <Edit3 size={15} />
                  </button>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-gray-100 bg-[#fafafa] p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-gray-500">
                        <User size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                          Full Name
                        </p>
                        <p className="mt-1 truncate font-poppins text-xs font-bold text-[#171717]">
                          {user.name || "Not available"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-gray-100 bg-[#fafafa] p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-gray-500">
                        <Mail size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                          Email Address
                        </p>
                        <p className="mt-1 truncate font-poppins text-xs font-bold text-[#171717]">
                          {user.email || "Not available"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-gray-100 bg-[#fafafa] p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-gray-500">
                        <Phone size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                          Phone Number
                        </p>
                        <p className="mt-1 truncate font-poppins text-xs font-bold text-[#171717]">
                          {user.phone || "Not available"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-gray-100 bg-[#fafafa] p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-gray-500">
                        <CalendarDays size={16} />
                      </div>
                      <div>
                        <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                          Account Status
                        </p>
                        <p className="mt-1 font-poppins text-xs font-bold text-emerald-600">
                          Active
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Quick Actions */}
              <section className="rounded-[26px] border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)] sm:p-7">
                <div>
                  <h2 className="font-poppins text-base font-black text-[#171717]">
                    Quick Actions
                  </h2>
                  <p className="mt-1 font-poppins text-[10px] text-gray-400">
                    Quickly access your account features
                  </p>
                </div>

                <div className="mt-5 divide-y divide-gray-100">
                  <Link
                    to="/profile/orders"
                    className="group flex items-center justify-between py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                        <Package size={17} />
                      </div>
                      <div>
                        <p className="font-poppins text-xs font-bold text-gray-800">My Orders</p>
                        <p className="mt-1 font-poppins text-[10px] text-gray-400">
                          Track and view your orders
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      size={17}
                      className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#ed1c24]"
                    />
                  </Link>

                  <Link to="/wishlist" className="group flex items-center justify-between py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50 text-pink-500">
                        <Heart size={17} />
                      </div>
                      <div>
                        <p className="font-poppins text-xs font-bold text-gray-800">
                          My Wishlist
                        </p>
                        <p className="mt-1 font-poppins text-[10px] text-gray-400">
                          View your favorite food
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      size={17}
                      className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-pink-500"
                    />
                  </Link>

                  <Link to="/cart" className="group flex items-center justify-between py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                        <ShoppingBag size={17} />
                      </div>
                      <div>
                        <p className="font-poppins text-xs font-bold text-gray-800">
                          Shopping Cart
                        </p>
                        <p className="mt-1 font-poppins text-[10px] text-gray-400">
                          {totalItems || 0} items currently in cart
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      size={17}
                      className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-orange-500"
                    />
                  </Link>

                  <button
                    type="button"
                    className="group flex w-full items-center justify-between py-4 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-500">
                        <Bell size={17} />
                      </div>
                      <div>
                        <p className="font-poppins text-xs font-bold text-gray-800">
                          Notifications
                        </p>
                        <p className="mt-1 font-poppins text-[10px] text-gray-400">
                          Manage order notifications
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      size={17}
                      className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-blue-500"
                    />
                  </button>
                </div>
              </section>
            </div>

            {/* RIGHT SIDEBAR */}
            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              {/* Security Card */}
              <div className="overflow-hidden rounded-[26px] border border-gray-100 bg-white shadow-[0_10px_35px_rgba(0,0,0,0.04)]">
                <div className="bg-[#171717] p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <p className="font-poppins text-sm font-black text-white">
                        Account Security
                      </p>
                      <p className="mt-1 font-poppins text-[10px] text-white/50">
                        Your account is protected
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-poppins text-[10px] font-semibold text-gray-400">
                      Profile Completion
                    </span>
                    <span className="font-poppins text-[10px] font-black text-emerald-600">
                      100%
                    </span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full w-full rounded-full bg-emerald-500" />
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <Check size={13} className="text-emerald-500" />
                      <span className="font-poppins text-[10px] font-semibold text-gray-500">
                        Personal information added
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check size={13} className="text-emerald-500" />
                      <span className="font-poppins text-[10px] font-semibold text-gray-500">
                        Email address connected
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check size={13} className="text-emerald-500" />
                      <span className="font-poppins text-[10px] font-semibold text-gray-500">
                        Phone number connected
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="rounded-[26px] border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)]">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-poppins text-sm font-black text-[#171717]">
                      Delivery Address
                    </h3>
                    <p className="mt-1 font-poppins text-[10px] text-gray-400">
                      Default delivery location
                    </p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                    <MapPin size={16} />
                  </div>
                </div>

                <div className="mt-5 rounded-2xl bg-[#fafafa] p-4">
                  <p className="font-poppins text-[10px] font-black uppercase tracking-wide text-gray-400">
                    Current Address
                  </p>
                  <p className="mt-2 font-poppins text-xs font-bold leading-5 text-gray-700">
                    Add your delivery address during checkout.
                  </p>
                  <Link
                    to="/menu"
                    className="mt-4 inline-flex items-center gap-1.5 font-poppins text-[10px] font-black text-[#ed1c24] transition hover:text-[#c91017]"
                  >
                    Start an Order
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              {/* Logout Button */}
              <button
                type="button"
                onClick={() => setShowLogoutModal(true)}
                className="flex w-full items-center justify-between rounded-[22px] border border-red-100 bg-white p-5 text-left shadow-[0_8px_25px_rgba(0,0,0,0.03)] transition hover:border-red-200 hover:bg-red-50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500">
                    <LogOut size={17} />
                  </div>
                  <div>
                    <p className="font-poppins text-xs font-black text-red-500">Logout</p>
                    <p className="mt-1 font-poppins text-[10px] text-gray-400">
                      Sign out of your account
                    </p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-red-400" />
              </button>
            </aside>
          </div>
        </Container>
      </section>

      {/* =====================================================
          EDIT PROFILE MODAL
      ====================================================== */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="font-poppins text-lg font-black text-[#171717]">Edit Profile</h3>
              <button
                onClick={() => setIsEditing(false)}
                className="rounded-full p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block font-poppins text-xs font-bold text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 font-poppins text-xs outline-none transition focus:border-[#ed1c24]"
                />
              </div>

              <div>
                <label className="mb-1 block font-poppins text-xs font-bold text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 font-poppins text-xs outline-none transition focus:border-[#ed1c24]"
                />
              </div>

              <div>
                <label className="mb-1 block font-poppins text-xs font-bold text-gray-700">
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 font-poppins text-xs outline-none transition focus:border-[#ed1c24]"
                />
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-xl border border-gray-200 px-5 py-2.5 font-poppins text-xs font-bold text-gray-600 transition hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#ed1c24] px-5 py-2.5 font-poppins text-xs font-bold text-white transition hover:bg-[#c91017]"
                >
                  {saved ? <Check size={16} /> : <Save size={16} />}
                  {saved ? "Saved!" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================
          LOGOUT CONFIRMATION MODAL
      ====================================================== */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-[24px] bg-white p-6 text-center shadow-2xl sm:p-7">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
              <LogOut size={24} />
            </div>

            <h3 className="mt-4 font-poppins text-lg font-black text-[#171717]">
              Confirm Logout
            </h3>

            <p className="mt-2 font-poppins text-xs text-gray-400">
              Are you sure you want to log out of your account?
            </p>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="w-full rounded-xl border border-gray-200 py-3 font-poppins text-xs font-bold text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full rounded-xl bg-red-500 py-3 font-poppins text-xs font-bold text-white transition hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Profile;