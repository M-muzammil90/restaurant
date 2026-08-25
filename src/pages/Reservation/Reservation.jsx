import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Info,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Sparkles,
  Users,
  Utensils,
} from "lucide-react";

import Container from "../../components/common/Container";
import { useAuth } from "../../context/AuthContext";

/* ============================================================
   CONSTANTS
============================================================ */

const BRAND_RED = "#ed1c24";
const BRAND_DARK = "#171717";
const BRAND_GOLD = "#c8922a";

const TIME_SLOTS = [
  "11:30 AM",
  "12:30 PM",
  "01:30 PM",
  "02:30 PM",
  "03:30 PM",
  "05:30 PM",
  "06:30 PM",
  "07:30 PM",
  "08:30 PM",
  "09:30 PM",
  "10:30 PM",
];

const DINING_OPTIONS = [
  {
    id: "indoor",
    title: "Indoor Dining",
    description: "Comfortable air-conditioned seating",
  },
  {
    id: "outdoor",
    title: "Outdoor Dining",
    description: "Fresh air & relaxed atmosphere",
  },
  {
    id: "private",
    title: "Private Dining",
    description: "Perfect for special occasions",
  },
];

const OCCASIONS = [
  "No Special Occasion",
  "Birthday",
  "Anniversary",
  "Family Gathering",
  "Business Dinner",
  "Other",
];

/* ============================================================
   HELPERS
============================================================ */

const getToday = () => {
  const today = new Date();
  return today.toISOString().split("T")[0];
};

const getMaxDate = () => {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date.toISOString().split("T")[0];
};

const formatDate = (date) => {
  if (!date) return "";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-PK", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

/* ============================================================
   REUSABLE COMPONENTS
============================================================ */

const SectionHeader = ({ number, title, description, variant = "red" }) => {
  const colors = {
    red: "bg-[#fff1f1] text-[#ed1c24]",
    gold: "bg-[#fff8e8] text-[#b47c16]",
    green: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-poppins text-sm font-black ${colors[variant]}`}
      >
        {number}
      </div>

      <div>
        <h2 className="font-poppins text-sm font-black text-[#171717] sm:text-base">
          {title}
        </h2>

        <p className="mt-0.5 font-poppins text-[10px] leading-5 text-gray-400">
          {description}
        </p>
      </div>
    </div>
  );
};

const FieldLabel = ({ children, htmlFor }) => (
  <label
    htmlFor={htmlFor}
    className="mb-2 block font-poppins text-[10px] font-black uppercase tracking-[0.08em] text-gray-500"
  >
    {children}
  </label>
);

/* ============================================================
   COMPONENT
============================================================ */

const Reservation = () => {
  const { user, isAuthenticated } = useAuth();

  const [form, setForm] = useState({
    date: getToday(),
    time: "07:30 PM",
    guests: 2,
    dining: "indoor",
    occasion: "No Special Occasion",
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [reservationId, setReservationId] = useState("");

  /* ==========================================================
     USER DATA
  ========================================================== */

  useEffect(() => {
    if (!user) return;

    setForm((prev) => ({
      ...prev,
      name: prev.name || user.name || "",
      email: prev.email || user.email || "",
      phone: prev.phone || user.phone || "",
    }));
  }, [user]);

  /* ==========================================================
     FORM HELPERS
  ========================================================== */

  const updateForm = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const increaseGuests = () => {
    setForm((prev) => ({
      ...prev,
      guests: Math.min(prev.guests + 1, 20),
    }));
  };

  const decreaseGuests = () => {
    setForm((prev) => ({
      ...prev,
      guests: Math.max(prev.guests - 1, 1),
    }));
  };

  /* ==========================================================
     VALIDATION
  ========================================================== */

  const validateForm = () => {
    const newErrors = {};

    if (!form.date) {
      newErrors.date = "Please select a reservation date.";
    }

    if (!form.time) {
      newErrors.time = "Please select a reservation time.";
    }

    if (!form.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (form.phone.replace(/\D/g, "").length < 10) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!form.guests || form.guests < 1) {
      newErrors.guests = "At least one guest is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  /* ==========================================================
     SUBMIT
  ========================================================== */

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    try {
      // Replace with your real API later:
      // await axios.post("/api/reservations", form);

      await new Promise((resolve) => setTimeout(resolve, 1400));

      const generatedId = `LD-R${Math.floor(
        100000 + Math.random() * 900000
      )}`;

      setReservationId(generatedId);
      setSuccess(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } finally {
      setSubmitting(false);
    }
  };

  /* ==========================================================
     NEW RESERVATION
  ========================================================== */

  const handleNewReservation = () => {
    setSuccess(false);
    setReservationId("");

    setForm((prev) => ({
      ...prev,
      date: getToday(),
      time: "07:30 PM",
      guests: 2,
      dining: "indoor",
      occasion: "No Special Occasion",
      notes: "",
    }));

    setErrors({});
  };

  /* ==========================================================
     SELECTED DINING
  ========================================================== */

  const selectedDining = useMemo(() => {
    return (
      DINING_OPTIONS.find((item) => item.id === form.dining) ||
      DINING_OPTIONS[0]
    );
  }, [form.dining]);

  /* ==========================================================
     SUCCESS SCREEN
  ========================================================== */

  if (success) {
    return (
      <main className="min-h-screen bg-[#fffaf7] pb-20 pt-28 sm:pt-32">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="relative overflow-hidden rounded-[32px] border border-gray-100 bg-white px-5 py-12 text-center shadow-[0_25px_80px_rgba(0,0,0,0.07)] sm:px-12 sm:py-16">

              {/* Decorative Background */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#fff1f1]" />
              <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#fff8e8]" />

              <div className="relative z-10">
                {/* Success Icon */}
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[30px] bg-emerald-50 text-emerald-500 shadow-[0_15px_40px_rgba(16,185,129,0.12)]">
                  <CheckCircle2 size={48} strokeWidth={1.8} />
                </div>

                <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#fff8e8] px-4 py-2 font-poppins text-[9px] font-black uppercase tracking-[0.16em] text-[#b47c16]">
                  <Sparkles size={12} />
                  Reservation Confirmed
                </div>

                <h1 className="mt-5 font-poppins text-3xl font-black tracking-tight text-[#171717] sm:text-5xl">
                  Your Table is Reserved!
                </h1>

                <p className="mx-auto mt-4 max-w-xl font-poppins text-sm leading-7 text-gray-400">
                  Thank you for choosing Lahori Darbar. We look forward to
                  welcoming you and making your dining experience memorable.
                </p>

                {/* Reservation ID */}
                <div className="mx-auto mt-8 max-w-sm rounded-2xl border border-gray-100 bg-[#fafafa] p-5">
                  <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.16em] text-gray-400">
                    Reservation Number
                  </p>

                  <p className="mt-2 font-poppins text-2xl font-black tracking-[0.08em] text-[#ed1c24]">
                    {reservationId}
                  </p>
                </div>

                {/* Summary */}
                <div className="mx-auto mt-5 max-w-xl overflow-hidden rounded-2xl border border-gray-100 bg-white text-left">
                  <div className="grid sm:grid-cols-2">

                    <SummaryItem
                      icon={<CalendarDays size={16} />}
                      label="Date"
                      value={formatDate(form.date)}
                      iconClass="bg-[#fff1f1] text-[#ed1c24]"
                    />

                    <SummaryItem
                      icon={<Clock3 size={16} />}
                      label="Time"
                      value={form.time}
                      iconClass="bg-[#fff8e8] text-[#c8922a]"
                    />

                    <SummaryItem
                      icon={<Users size={16} />}
                      label="Guests"
                      value={`${form.guests} ${
                        form.guests === 1 ? "Guest" : "Guests"
                      }`}
                      iconClass="bg-emerald-50 text-emerald-600"
                    />

                    <SummaryItem
                      icon={<Utensils size={16} />}
                      label="Seating"
                      value={selectedDining.title}
                      iconClass="bg-blue-50 text-blue-600"
                    />

                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    to="/"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3.5 font-poppins text-xs font-extrabold text-gray-700 transition hover:border-[#ed1c24] hover:bg-[#fff5f5] hover:text-[#ed1c24]"
                  >
                    Back to Home
                  </Link>

                  <button
                    type="button"
                    onClick={handleNewReservation}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ed1c24] px-6 py-3.5 font-poppins text-xs font-extrabold text-white shadow-[0_10px_25px_rgba(237,28,36,0.2)] transition hover:bg-[#c91017]"
                  >
                    Make Another Reservation
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </main>
    );
  }

  /* ============================================================
     MAIN PAGE
  ============================================================ */

  return (
    <main className="min-h-screen bg-[#fffaf7] pb-20 pt-20 sm:pt-24">

      {/* ======================================================
          HERO
      ======================================================= */}

      <section className="relative overflow-hidden bg-[#111]">

        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=1800&auto=format&fit=crop"
            alt="Lahori Darbar restaurant dining"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/25" />

          {/* Bottom blend */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#fffaf7] to-transparent" />
        </div>

        <Container>
          <div className="relative flex min-h-[540px] items-center py-24 sm:min-h-[600px] lg:min-h-[630px]">

            <div className="relative z-10 max-w-3xl">

              {/* Eyebrow */}
              <div className="mb-6 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#ed1c24]" />

                <span className="font-poppins text-[10px] font-bold uppercase tracking-[0.3em] text-white/75">
                  Lahori Darbar • Lahore
                </span>
              </div>

              {/* Heading */}
              <h1 className="font-poppins text-5xl font-black leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-[76px]">
                Reserve
                <span className="block text-[#ed1c24]">
                  Your Table.
                </span>
              </h1>

              <p className="mt-7 max-w-xl font-poppins text-sm leading-7 text-white/65 sm:text-base">
                Good food deserves good company. Reserve your table at
                Lahori Darbar and enjoy authentic flavours, warm hospitality
                and an unforgettable dining experience.
              </p>

              {/* Hero Features */}
              <div className="mt-9 flex flex-wrap gap-3">

                <HeroBadge
                  icon={<CalendarDays size={14} />}
                  text="Easy Booking"
                />

                <HeroBadge
                  icon={<Clock3 size={14} />}
                  text="Open Daily"
                />

                <HeroBadge
                  icon={<Users size={14} />}
                  text="Families & Groups"
                />

              </div>

              {/* Bottom Label */}
              <div className="mt-9 flex items-center gap-3">
                <span className="h-px w-8 bg-[#ed1c24]" />

                <span className="font-poppins text-[9px] font-semibold uppercase tracking-[0.28em] text-white/35">
                  Taste • Tradition • Together
                </span>
              </div>
            </div>

            {/* Decorative Rings */}
            <div className="pointer-events-none absolute right-[4%] top-1/2 hidden h-72 w-72 -translate-y-1/2 rounded-full border border-[#ed1c24]/20 lg:block" />

            <div className="pointer-events-none absolute right-[9%] top-1/2 hidden h-44 w-44 -translate-y-1/2 rounded-full border border-white/10 lg:block" />

            <div className="pointer-events-none absolute right-[14%] top-1/2 hidden h-16 w-16 -translate-y-1/2 rounded-full bg-[#ed1c24]/10 lg:block" />

          </div>
        </Container>
      </section>

      <Container>

        {/* ====================================================
            PAGE INTRO
        ===================================================== */}

        <section className="relative z-10 -mt-8 mb-8">

          <div className="rounded-[24px] border border-gray-100 bg-white p-5 shadow-[0_15px_50px_rgba(0,0,0,0.06)] sm:p-6">

            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

              <div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#ed1c24]" />

                  <span className="font-poppins text-[9px] font-black uppercase tracking-[0.18em] text-[#ed1c24]">
                    Table Reservations
                  </span>
                </div>

                <h2 className="mt-2 font-poppins text-2xl font-black tracking-tight text-[#171717] sm:text-3xl">
                  Plan Your Dining Experience
                </h2>

                <p className="mt-1 max-w-2xl font-poppins text-xs leading-6 text-gray-400">
                  Choose your date, time, guests and preferred seating.
                  We'll take care of the rest.
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3 rounded-2xl bg-[#fafafa] px-4 py-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff8e8] text-[#c8922a]">
                  <Clock3 size={17} />
                </div>

                <div>
                  <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                    Restaurant Hours
                  </p>

                  <p className="mt-0.5 font-poppins text-xs font-black text-gray-700">
                    11:00 AM – 12:00 AM
                  </p>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* ====================================================
            MAIN GRID
        ===================================================== */}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_370px] xl:grid-cols-[minmax(0,1fr)_400px]">

          {/* ==================================================
              FORM
          ================================================== */}

          <form
            id="reservation-form"
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* =================================================
                STEP 1
            ================================================= */}

            <section className="overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-[0_8px_35px_rgba(0,0,0,0.035)]">

              <div className="border-b border-gray-100 px-5 py-5 sm:px-7">
                <SectionHeader
                  number="01"
                  title="Choose Date & Time"
                  description="Select when you'd like to dine with us."
                />
              </div>

              <div className="p-5 sm:p-7">

                {/* Date */}
                <div>
                  <FieldLabel htmlFor="reservation-date">
                    Reservation Date
                  </FieldLabel>

                  <div className="relative">
                    <CalendarDays
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#ed1c24]"
                    />

                    <input
                      id="reservation-date"
                      type="date"
                      min={getToday()}
                      max={getMaxDate()}
                      value={form.date}
                      onChange={(e) =>
                        updateForm("date", e.target.value)
                      }
                      className={`h-12 w-full rounded-xl border bg-white pl-11 pr-4 font-poppins text-xs font-semibold text-gray-700 outline-none transition ${
                        errors.date
                          ? "border-red-400 ring-2 ring-red-100"
                          : "border-gray-200 focus:border-[#ed1c24] focus:ring-2 focus:ring-[#ed1c24]/10"
                      }`}
                    />
                  </div>

                  {errors.date && (
                    <p className="mt-1.5 font-poppins text-[10px] font-medium text-red-500">
                      {errors.date}
                    </p>
                  )}
                </div>

                {/* Time */}
                <div className="mt-7">

                  <div className="mb-3 flex items-center justify-between">
                    <FieldLabel>Select Time</FieldLabel>

                    <span className="flex items-center gap-1 font-poppins text-[9px] text-gray-400">
                      <Clock3 size={11} />
                      Available slots
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                    {TIME_SLOTS.map((time) => {
                      const selected = form.time === time;

                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => updateForm("time", time)}
                          className={`rounded-xl border px-3 py-3.5 font-poppins text-[10px] font-bold transition-all ${
                            selected
                              ? "border-[#ed1c24] bg-[#ed1c24] text-white shadow-[0_8px_20px_rgba(237,28,36,0.18)]"
                              : "border-gray-200 bg-white text-gray-600 hover:border-[#ed1c24] hover:bg-[#fff5f5] hover:text-[#ed1c24]"
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>

                  {errors.time && (
                    <p className="mt-1.5 font-poppins text-[10px] font-medium text-red-500">
                      {errors.time}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* =================================================
                STEP 2
            ================================================= */}

            <section className="overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-[0_8px_35px_rgba(0,0,0,0.035)]">

              <div className="border-b border-gray-100 px-5 py-5 sm:px-7">
                <SectionHeader
                  number="02"
                  title="Guests & Seating"
                  description="Tell us how many guests are joining you."
                  variant="gold"
                />
              </div>

              <div className="p-5 sm:p-7">

                {/* Guests */}
                <div>
                  <FieldLabel>Number of Guests</FieldLabel>

                  <div className="flex items-center justify-between rounded-2xl border border-gray-200 bg-[#fafafa] p-3.5">

                    <div className="flex items-center gap-3">

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#ed1c24] shadow-sm">
                        <Users size={18} />
                      </div>

                      <div>
                        <p className="font-poppins text-xs font-black text-gray-700">
                          {form.guests}{" "}
                          {form.guests === 1 ? "Guest" : "Guests"}
                        </p>

                        <p className="mt-0.5 font-poppins text-[9px] text-gray-400">
                          Maximum 20 guests
                        </p>
                      </div>

                    </div>

                    <div className="flex items-center gap-2">

                      <button
                        type="button"
                        onClick={decreaseGuests}
                        disabled={form.guests <= 1}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition hover:border-[#ed1c24] hover:text-[#ed1c24] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus size={15} />
                      </button>

                      <span className="flex h-9 min-w-9 items-center justify-center rounded-xl bg-[#ed1c24] px-2 font-poppins text-xs font-black text-white">
                        {form.guests}
                      </span>

                      <button
                        type="button"
                        onClick={increaseGuests}
                        disabled={form.guests >= 20}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition hover:border-[#ed1c24] hover:text-[#ed1c24] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Plus size={15} />
                      </button>

                    </div>
                  </div>
                </div>

                {/* Dining */}
                <div className="mt-7">

                  <FieldLabel>Dining Preference</FieldLabel>

                  <div className="grid gap-3 md:grid-cols-3">

                    {DINING_OPTIONS.map((option) => {
                      const selected = form.dining === option.id;

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            updateForm("dining", option.id)
                          }
                          className={`relative rounded-2xl border p-4 text-left transition-all ${
                            selected
                              ? "border-[#ed1c24] bg-[#fff5f5] shadow-[0_8px_20px_rgba(237,28,36,0.06)]"
                              : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                          }`}
                        >
                          {selected && (
                            <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#ed1c24] text-white">
                              <Check size={12} />
                            </span>
                          )}

                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                              selected
                                ? "bg-[#ed1c24] text-white"
                                : "bg-gray-50 text-gray-500"
                            }`}
                          >
                            <Utensils size={16} />
                          </div>

                          <p className="mt-3 font-poppins text-xs font-black text-gray-700">
                            {option.title}
                          </p>

                          <p className="mt-1 font-poppins text-[9px] leading-4 text-gray-400">
                            {option.description}
                          </p>
                        </button>
                      );
                    })}

                  </div>
                </div>
              </div>
            </section>

            {/* =================================================
                STEP 3
            ================================================= */}

            <section className="overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-[0_8px_35px_rgba(0,0,0,0.035)]">

              <div className="border-b border-gray-100 px-5 py-5 sm:px-7">
                <SectionHeader
                  number="03"
                  title="Your Details"
                  description="We'll use these details to confirm your reservation."
                  variant="green"
                />
              </div>

              <div className="p-5 sm:p-7">

                {!isAuthenticated && (
                  <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[#f3dfad] bg-[#fffaf0] p-4">
                    <Info
                      size={16}
                      className="mt-0.5 shrink-0 text-[#c8922a]"
                    />

                    <p className="font-poppins text-[10px] leading-5 text-gray-500">
                      Already have an account?{" "}
                      <Link
                        to="/login"
                        className="font-bold text-[#ed1c24] hover:underline"
                      >
                        Login
                      </Link>{" "}
                      to automatically use your saved information.
                    </p>
                  </div>
                )}

                <div className="grid gap-5 md:grid-cols-2">

                  {/* Name */}
                  <InputField
                    id="reservation-name"
                    label="Full Name"
                    icon={<Users size={16} />}
                    value={form.name}
                    placeholder="Muhammad Muzamil"
                    error={errors.name}
                    onChange={(value) =>
                      updateForm("name", value)
                    }
                  />

                  {/* Phone */}
                  <InputField
                    id="reservation-phone"
                    label="Phone Number"
                    icon={<Phone size={16} />}
                    type="tel"
                    value={form.phone}
                    placeholder="+92 300 0000000"
                    error={errors.phone}
                    onChange={(value) =>
                      updateForm("phone", value)
                    }
                  />

                  {/* Email */}
                  <div className="md:col-span-2">
                    <InputField
                      id="reservation-email"
                      label="Email Address"
                      icon={<Mail size={16} />}
                      type="email"
                      value={form.email}
                      placeholder="you@example.com"
                      error={errors.email}
                      onChange={(value) =>
                        updateForm("email", value)
                      }
                    />
                  </div>

                  {/* Occasion */}
                  <div className="md:col-span-2">

                    <FieldLabel htmlFor="occasion">
                      Special Occasion
                    </FieldLabel>

                    <div className="relative">
                      <select
                        id="occasion"
                        value={form.occasion}
                        onChange={(e) =>
                          updateForm(
                            "occasion",
                            e.target.value
                          )
                        }
                        className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-10 font-poppins text-xs font-medium text-gray-700 outline-none transition focus:border-[#ed1c24] focus:ring-2 focus:ring-[#ed1c24]/10"
                      >
                        {OCCASIONS.map((occasion) => (
                          <option key={occasion} value={occasion}>
                            {occasion}
                          </option>
                        ))}
                      </select>

                      <ChevronDown
                        size={16}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="md:col-span-2">

                    <FieldLabel htmlFor="reservation-notes">
                      Special Requests{" "}
                      <span className="font-normal text-gray-300">
                        (Optional)
                      </span>
                    </FieldLabel>

                    <textarea
                      id="reservation-notes"
                      rows={4}
                      maxLength={500}
                      value={form.notes}
                      onChange={(e) =>
                        updateForm("notes", e.target.value)
                      }
                      placeholder="Any special seating request, dietary preference or message..."
                      className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3.5 font-poppins text-xs font-medium leading-5 text-gray-700 outline-none transition placeholder:text-gray-300 focus:border-[#ed1c24] focus:ring-2 focus:ring-[#ed1c24]/10"
                    />

                    <div className="mt-1 flex justify-end">
                      <span className="font-poppins text-[9px] text-gray-300">
                        {form.notes.length}/500
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* Mobile CTA */}
            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ed1c24] px-6 py-4 font-poppins text-xs font-extrabold text-white shadow-[0_12px_30px_rgba(237,28,36,0.2)] transition hover:bg-[#c91017] disabled:cursor-not-allowed disabled:opacity-70 lg:hidden"
            >
              {submitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Confirming Reservation...
                </>
              ) : (
                <>
                  Confirm Reservation
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* ==================================================
              SIDEBAR
          ================================================== */}

          <aside className="lg:sticky lg:top-24 lg:h-fit">

            <div className="overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.055)]">

              {/* Header */}
              <div className="relative overflow-hidden bg-[#171717] px-5 py-6 sm:px-6">

                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full border border-white/5" />

                <span className="relative font-poppins text-[9px] font-black uppercase tracking-[0.18em] text-[#f2b705]">
                  Reservation Summary
                </span>

                <h2 className="relative mt-2 font-poppins text-xl font-black text-white">
                  Your Table
                </h2>

                <p className="relative mt-1 font-poppins text-[10px] leading-5 text-white/45">
                  Review your reservation before confirming.
                </p>
              </div>

              <div className="p-5 sm:p-6">

                <div className="space-y-5">

                  <SummaryRow
                    icon={<CalendarDays size={17} />}
                    label="Date"
                    value={formatDate(form.date)}
                    iconClass="bg-[#fff1f1] text-[#ed1c24]"
                  />

                  <SummaryRow
                    icon={<Clock3 size={17} />}
                    label="Time"
                    value={form.time}
                    iconClass="bg-[#fff8e8] text-[#c8922a]"
                  />

                  <SummaryRow
                    icon={<Users size={17} />}
                    label="Guests"
                    value={`${form.guests} ${
                      form.guests === 1 ? "Guest" : "Guests"
                    }`}
                    iconClass="bg-emerald-50 text-emerald-600"
                  />

                  <SummaryRow
                    icon={<Utensils size={17} />}
                    label="Seating"
                    value={selectedDining.title}
                    iconClass="bg-blue-50 text-blue-600"
                  />

                </div>

                <div className="my-6 h-px bg-gray-100" />

                {/* Restaurant */}
                <div className="rounded-2xl bg-[#fafafa] p-4">

                  <div className="flex items-start gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#ed1c24] shadow-sm">
                      <MapPin size={15} />
                    </div>

                    <div>
                      <p className="font-poppins text-xs font-black text-gray-700">
                        Lahori Darbar
                      </p>

                      <p className="mt-1 font-poppins text-[9px] leading-4 text-gray-400">
                        Gulberg, Lahore
                      </p>
                    </div>

                  </div>
                </div>

                {/* Desktop CTA */}
                <button
                  type="submit"
                  form="reservation-form"
                  disabled={submitting}
                  className="mt-5 hidden w-full items-center justify-center gap-2 rounded-xl bg-[#ed1c24] px-5 py-4 font-poppins text-xs font-extrabold text-white shadow-[0_10px_24px_rgba(237,28,36,0.2)] transition hover:bg-[#c91017] disabled:cursor-not-allowed disabled:opacity-70 lg:flex"
                >
                  {submitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Confirming...
                    </>
                  ) : (
                    <>
                      Confirm Reservation
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>

                <div className="mt-4 flex items-start gap-2">
                  <Info
                    size={13}
                    className="mt-0.5 shrink-0 text-gray-300"
                  />

                  <p className="font-poppins text-[9px] leading-4 text-gray-400">
                    Your reservation request will be confirmed after
                    availability is verified by our team.
                  </p>
                </div>
              </div>
            </div>

            {/* Help Card */}
            <div className="mt-4 rounded-2xl border border-gray-100 bg-white p-4">

              <div className="flex items-center justify-between">

                <div>
                  <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                    Need Help?
                  </p>

                  <p className="mt-1 font-poppins text-xs font-bold text-gray-700">
                    Call our restaurant
                  </p>
                </div>

                <a
                  href="tel:111666111"
                  aria-label="Call Lahori Darbar"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24] transition hover:bg-[#ed1c24] hover:text-white"
                >
                  <Phone size={16} />
                </a>

              </div>

              <a
                href="tel:111666111"
                className="mt-3 block font-poppins text-sm font-black text-[#ed1c24]"
              >
                111-666-111
              </a>
            </div>

          </aside>
        </div>

        {/* ====================================================
            TRUST STRIP
        ===================================================== */}

        <section className="mt-8 grid gap-3 sm:grid-cols-3">

          <TrustCard
            icon={<Check size={17} />}
            title="Easy Reservation"
            description="Quick & simple booking"
            iconClass="bg-emerald-50 text-emerald-600"
          />

          <TrustCard
            icon={<Clock3 size={17} />}
            title="Flexible Timing"
            description="Multiple slots available"
            iconClass="bg-[#fff8e8] text-[#c8922a]"
          />

          <TrustCard
            icon={<Sparkles size={17} />}
            title="Premium Experience"
            description="Authentic Lahori dining"
            iconClass="bg-[#fff1f1] text-[#ed1c24]"
          />

        </section>

      </Container>
    </main>
  );
};

/* ============================================================
   SMALL COMPONENTS
============================================================ */

const HeroBadge = ({ icon, text }) => (
  <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-4 py-2.5 backdrop-blur-md">
    <span className="text-[#ed1c24]">{icon}</span>

    <span className="font-poppins text-[10px] font-semibold text-white/75">
      {text}
    </span>
  </div>
);

const InputField = ({
  id,
  label,
  icon,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
}) => (
  <div>
    <FieldLabel htmlFor={id}>{label}</FieldLabel>

    <div className="relative">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
        {icon}
      </span>

      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`h-12 w-full rounded-xl border bg-white pl-11 pr-4 font-poppins text-xs font-medium text-gray-700 outline-none transition placeholder:text-gray-300 ${
          error
            ? "border-red-400 ring-2 ring-red-100"
            : "border-gray-200 focus:border-[#ed1c24] focus:ring-2 focus:ring-[#ed1c24]/10"
        }`}
      />
    </div>

    {error && (
      <p className="mt-1.5 font-poppins text-[10px] font-medium text-red-500">
        {error}
      </p>
    )}
  </div>
);

const SummaryRow = ({
  icon,
  label,
  value,
  iconClass,
}) => (
  <div className="flex items-start gap-3">
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
    >
      {icon}
    </div>

    <div className="min-w-0">
      <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <p className="mt-1 font-poppins text-xs font-bold leading-5 text-gray-700">
        {value}
      </p>
    </div>
  </div>
);

const SummaryItem = ({
  icon,
  label,
  value,
  iconClass,
}) => (
  <div className="border-b border-gray-100 p-4 last:border-b-0 sm:border-b-0 sm:[&:nth-child(odd)]:border-r sm:[&:nth-child(-n+2)]:border-b">
    <div className="flex items-start gap-3">

      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
      >
        {icon}
      </div>

      <div>
        <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
          {label}
        </p>

        <p className="mt-1 font-poppins text-xs font-bold leading-5 text-gray-700">
          {value}
        </p>
      </div>

    </div>
  </div>
);

const TrustCard = ({
  icon,
  title,
  description,
  iconClass,
}) => (
  <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">

    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
    >
      {icon}
    </div>

    <div>
      <p className="font-poppins text-xs font-black text-gray-700">
        {title}
      </p>

      <p className="mt-0.5 font-poppins text-[9px] text-gray-400">
        {description}
      </p>
    </div>

  </div>
);

export default Reservation;