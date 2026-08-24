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
  X,
} from "lucide-react";

import Container from "../../components/common/Container";
import { useAuth } from "../../context/AuthContext";

/* ============================================================
   CONSTANTS
============================================================ */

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

  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-PK",
    {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );
};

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
     UPDATE USER DATA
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
     HANDLERS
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
      newErrors.date = "Please select a date.";
    }

    if (!form.time) {
      newErrors.time = "Please select a time.";
    }

    if (!form.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (
      form.phone.replace(/\D/g, "").length < 10
    ) {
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

    /*
     * ----------------------------------------------------------
     * DEMO API DELAY
     * ----------------------------------------------------------
     * Later replace this section with axios/fetch:
     *
     * await axios.post("/api/reservations", form)
     * ----------------------------------------------------------
     */

    await new Promise((resolve) =>
      setTimeout(resolve, 1400)
    );

    const generatedId = `LD-R${Math.floor(
      100000 + Math.random() * 900000
    )}`;

    setReservationId(generatedId);
    setSubmitting(false);
    setSuccess(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* ==========================================================
     RESET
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
  };

  /* ==========================================================
     SELECTED DINING
  ========================================================== */

  const selectedDining = useMemo(() => {
    return (
      DINING_OPTIONS.find(
        (item) => item.id === form.dining
      ) || DINING_OPTIONS[0]
    );
  }, [form.dining]);

  /* ==========================================================
     SUCCESS STATE
  ========================================================== */

  if (success) {
    return (
      <main className="min-h-screen bg-[#fffaf7] pb-20 pt-28 sm:pt-32">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="relative overflow-hidden rounded-[32px] border border-gray-100 bg-white px-6 py-12 text-center shadow-[0_20px_70px_rgba(0,0,0,0.07)] sm:px-12 sm:py-16">
              {/* Decorative */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#fff1f1]" />

              <div className="pointer-events-none absolute -bottom-24 -left-20 h-52 w-52 rounded-full bg-[#fff8e8]" />

              {/* Success Icon */}
              <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-[30px] bg-emerald-50 text-emerald-500 shadow-[0_15px_35px_rgba(16,185,129,0.12)]">
                <CheckCircle2
                  size={48}
                  strokeWidth={1.8}
                />
              </div>

              <div className="relative">
                <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#fff8e8] px-4 py-2 font-poppins text-[9px] font-black uppercase tracking-[0.15em] text-[#b47c16]">
                  <Sparkles size={12} />
                  Reservation Confirmed
                </span>

                <h1 className="mt-5 font-poppins text-3xl font-black tracking-tight text-[#171717] sm:text-4xl">
                  Your Table is Reserved!
                </h1>

                <p className="mx-auto mt-3 max-w-lg font-poppins text-sm leading-6 text-gray-400">
                  Thank you for choosing Lahori Darbar. We
                  look forward to welcoming you for an
                  unforgettable dining experience.
                </p>

                {/* Reservation ID */}
                <div className="mx-auto mt-7 max-w-sm rounded-2xl border border-gray-100 bg-[#fafafa] p-4">
                  <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.15em] text-gray-400">
                    Reservation Number
                  </p>

                  <p className="mt-1 font-poppins text-xl font-black tracking-wide text-[#ed1c24]">
                    {reservationId}
                  </p>
                </div>

                {/* Summary */}
                <div className="mx-auto mt-5 max-w-lg rounded-2xl border border-gray-100 bg-white text-left">
                  <div className="grid gap-0 sm:grid-cols-2">
                    <div className="border-b border-gray-100 p-4 sm:border-r">
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                          <CalendarDays size={16} />
                        </div>

                        <div>
                          <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                            Date
                          </p>

                          <p className="mt-1 font-poppins text-xs font-bold text-gray-700">
                            {formatDate(form.date)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-b border-gray-100 p-4">
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fff8e8] text-[#c8922a]">
                          <Clock3 size={16} />
                        </div>

                        <div>
                          <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                            Time
                          </p>

                          <p className="mt-1 font-poppins text-xs font-bold text-gray-700">
                            {form.time}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 sm:border-r">
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                          <Users size={16} />
                        </div>

                        <div>
                          <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                            Guests
                          </p>

                          <p className="mt-1 font-poppins text-xs font-bold text-gray-700">
                            {form.guests}{" "}
                            {form.guests === 1
                              ? "Guest"
                              : "Guests"}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <Utensils size={16} />
                        </div>

                        <div>
                          <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                            Seating
                          </p>

                          <p className="mt-1 font-poppins text-xs font-bold text-gray-700">
                            {selectedDining.title}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    to="/"
                    className="
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      border
                      border-gray-200
                      bg-white
                      px-6
                      py-3.5
                      font-poppins
                      text-xs
                      font-extrabold
                      text-gray-700
                      transition
                      hover:border-[#ed1c24]
                      hover:bg-[#fff5f5]
                      hover:text-[#ed1c24]
                    "
                  >
                    Back to Home
                  </Link>

                  <button
                    type="button"
                    onClick={handleNewReservation}
                    className="
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      bg-[#ed1c24]
                      px-6
                      py-3.5
                      font-poppins
                      text-xs
                      font-extrabold
                      text-white
                      shadow-[0_10px_24px_rgba(237,28,36,0.2)]
                      transition
                      hover:bg-[#c91017]
                    "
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
     MAIN
  ============================================================ */

  return (
    <main className="min-h-screen bg-[#fffaf7] pb-20 pt-28 sm:pt-32">
      <Container>
        {/* ======================================================
            PAGE HEADER
        ======================================================= */}

        <section className="mb-8">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#ed1c24]" />

            <span className="font-poppins text-[10px] font-black uppercase tracking-[0.18em] text-[#ed1c24]">
              Lahori Darbar
            </span>
          </div>

          <div className="mt-2 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="font-poppins text-3xl font-black tracking-tight text-[#171717] sm:text-4xl lg:text-5xl">
                Reserve Your Table
              </h1>

              <p className="mt-2 max-w-2xl font-poppins text-sm leading-6 text-gray-400">
                Plan your perfect dining experience with
                Lahori Darbar. Choose your preferred date,
                time and seating.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-sm">
              <Clock3
                size={15}
                className="text-[#c8922a]"
              />

              <div>
                <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                  Restaurant Hours
                </p>

                <p className="mt-0.5 font-poppins text-xs font-bold text-gray-700">
                  11:00 AM – 12:00 AM
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            MAIN GRID
        ======================================================= */}

        <div className="grid gap-6 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_390px]">
          {/* ====================================================
              FORM
          ===================================================== */}

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* --------------------------------------------------
                STEP 1
            --------------------------------------------------- */}

            <section className="overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-[0_8px_35px_rgba(0,0,0,0.035)]">
              <div className="border-b border-gray-100 px-5 py-5 sm:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] font-poppins text-sm font-black text-[#ed1c24]">
                    01
                  </div>

                  <div>
                    <h2 className="font-poppins text-sm font-black text-[#171717]">
                      Choose Date & Time
                    </h2>

                    <p className="mt-0.5 font-poppins text-[10px] text-gray-400">
                      Select when you'd like to dine with us.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-7">
                {/* Date */}
                <div>
                  <label
                    htmlFor="reservation-date"
                    className="mb-2 block font-poppins text-[10px] font-black uppercase tracking-wide text-gray-500"
                  >
                    Reservation Date
                  </label>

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
                      onChange={(event) =>
                        updateForm(
                          "date",
                          event.target.value
                        )
                      }
                      className={`
                        h-12
                        w-full
                        rounded-xl
                        border
                        bg-white
                        pl-11
                        pr-4
                        font-poppins
                        text-xs
                        font-semibold
                        text-gray-700
                        outline-none
                        transition
                        ${
                          errors.date
                            ? "border-red-400 ring-2 ring-red-100"
                            : "border-gray-200 focus:border-[#ed1c24] focus:ring-2 focus:ring-[#ed1c24]/10"
                        }
                      `}
                    />
                  </div>

                  {errors.date && (
                    <p className="mt-1.5 font-poppins text-[10px] font-medium text-red-500">
                      {errors.date}
                    </p>
                  )}
                </div>

                {/* Time */}
                <div className="mt-6">
                  <div className="mb-3 flex items-center justify-between">
                    <label className="font-poppins text-[10px] font-black uppercase tracking-wide text-gray-500">
                      Select Time
                    </label>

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
                          onClick={() =>
                            updateForm("time", time)
                          }
                          className={`
                            rounded-xl
                            border
                            px-3
                            py-3
                            font-poppins
                            text-[10px]
                            font-bold
                            transition-all
                            ${
                              selected
                                ? "border-[#ed1c24] bg-[#ed1c24] text-white shadow-[0_7px_18px_rgba(237,28,36,0.18)]"
                                : "border-gray-200 bg-white text-gray-600 hover:border-[#ed1c24] hover:bg-[#fff5f5] hover:text-[#ed1c24]"
                            }
                          `}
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

            {/* --------------------------------------------------
                STEP 2
            --------------------------------------------------- */}

            <section className="overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-[0_8px_35px_rgba(0,0,0,0.035)]">
              <div className="border-b border-gray-100 px-5 py-5 sm:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff8e8] font-poppins text-sm font-black text-[#b47c16]">
                    02
                  </div>

                  <div>
                    <h2 className="font-poppins text-sm font-black text-[#171717]">
                      Guests & Seating
                    </h2>

                    <p className="mt-0.5 font-poppins text-[10px] text-gray-400">
                      Tell us how many guests are joining you.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-7">
                {/* Guests */}
                <div>
                  <label className="mb-3 block font-poppins text-[10px] font-black uppercase tracking-wide text-gray-500">
                    Number of Guests
                  </label>

                  <div className="flex items-center justify-between rounded-2xl border border-gray-200 bg-[#fafafa] p-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#ed1c24] shadow-sm">
                        <Users size={18} />
                      </div>

                      <div>
                        <p className="font-poppins text-xs font-black text-gray-700">
                          {form.guests}{" "}
                          {form.guests === 1
                            ? "Guest"
                            : "Guests"}
                        </p>

                        <p className="font-poppins text-[9px] text-gray-400">
                          Maximum 20 guests
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={decreaseGuests}
                        disabled={form.guests <= 1}
                        className="
                          flex
                          h-9
                          w-9
                          items-center
                          justify-center
                          rounded-xl
                          border
                          border-gray-200
                          bg-white
                          text-gray-600
                          transition
                          hover:border-[#ed1c24]
                          hover:text-[#ed1c24]
                          disabled:cursor-not-allowed
                          disabled:opacity-40
                        "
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
                        className="
                          flex
                          h-9
                          w-9
                          items-center
                          justify-center
                          rounded-xl
                          border
                          border-gray-200
                          bg-white
                          text-gray-600
                          transition
                          hover:border-[#ed1c24]
                          hover:text-[#ed1c24]
                          disabled:cursor-not-allowed
                          disabled:opacity-40
                        "
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Dining */}
                <div className="mt-6">
                  <label className="mb-3 block font-poppins text-[10px] font-black uppercase tracking-wide text-gray-500">
                    Dining Preference
                  </label>

                  <div className="grid gap-3 md:grid-cols-3">
                    {DINING_OPTIONS.map((option) => {
                      const selected =
                        form.dining === option.id;

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            updateForm(
                              "dining",
                              option.id
                            )
                          }
                          className={`
                            relative
                            rounded-2xl
                            border
                            p-4
                            text-left
                            transition-all
                            ${
                              selected
                                ? "border-[#ed1c24] bg-[#fff5f5]"
                                : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                            }
                          `}
                        >
                          {selected && (
                            <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#ed1c24] text-white">
                              <Check size={12} />
                            </span>
                          )}

                          <div
                            className={`
                              flex
                              h-9
                              w-9
                              items-center
                              justify-center
                              rounded-xl
                              ${
                                selected
                                  ? "bg-[#ed1c24] text-white"
                                  : "bg-gray-50 text-gray-500"
                              }
                            `}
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

            {/* --------------------------------------------------
                STEP 3
            --------------------------------------------------- */}

            <section className="overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-[0_8px_35px_rgba(0,0,0,0.035)]">
              <div className="border-b border-gray-100 px-5 py-5 sm:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 font-poppins text-sm font-black text-emerald-600">
                    03
                  </div>

                  <div>
                    <h2 className="font-poppins text-sm font-black text-[#171717]">
                      Your Details
                    </h2>

                    <p className="mt-0.5 font-poppins text-[10px] text-gray-400">
                      We'll use these details to confirm your
                      reservation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-7">
                {!isAuthenticated && (
                  <div className="mb-5 flex items-start gap-3 rounded-2xl border border-[#f3dfad] bg-[#fffaf0] p-4">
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
                      to automatically use your saved
                      information.
                    </p>
                  </div>
                )}

                <div className="grid gap-5 md:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="reservation-name"
                      className="mb-2 block font-poppins text-[10px] font-black uppercase tracking-wide text-gray-500"
                    >
                      Full Name
                    </label>

                    <div className="relative">
                      <Users
                        size={16}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        id="reservation-name"
                        type="text"
                        value={form.name}
                        onChange={(event) =>
                          updateForm(
                            "name",
                            event.target.value
                          )
                        }
                        placeholder="Muhammad Muzamil"
                        className={`
                          h-12
                          w-full
                          rounded-xl
                          border
                          bg-white
                          pl-11
                          pr-4
                          font-poppins
                          text-xs
                          font-medium
                          text-gray-700
                          outline-none
                          transition
                          ${
                            errors.name
                              ? "border-red-400 ring-2 ring-red-100"
                              : "border-gray-200 focus:border-[#ed1c24] focus:ring-2 focus:ring-[#ed1c24]/10"
                          }
                        `}
                      />
                    </div>

                    {errors.name && (
                      <p className="mt-1.5 font-poppins text-[10px] font-medium text-red-500">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="reservation-phone"
                      className="mb-2 block font-poppins text-[10px] font-black uppercase tracking-wide text-gray-500"
                    >
                      Phone Number
                    </label>

                    <div className="relative">
                      <Phone
                        size={16}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        id="reservation-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(event) =>
                          updateForm(
                            "phone",
                            event.target.value
                          )
                        }
                        placeholder="+92 300 0000000"
                        className={`
                          h-12
                          w-full
                          rounded-xl
                          border
                          bg-white
                          pl-11
                          pr-4
                          font-poppins
                          text-xs
                          font-medium
                          text-gray-700
                          outline-none
                          transition
                          ${
                            errors.phone
                              ? "border-red-400 ring-2 ring-red-100"
                              : "border-gray-200 focus:border-[#ed1c24] focus:ring-2 focus:ring-[#ed1c24]/10"
                          }
                        `}
                      />
                    </div>

                    {errors.phone && (
                      <p className="mt-1.5 font-poppins text-[10px] font-medium text-red-500">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="md:col-span-2">
                    <label
                      htmlFor="reservation-email"
                      className="mb-2 block font-poppins text-[10px] font-black uppercase tracking-wide text-gray-500"
                    >
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={16}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        id="reservation-email"
                        type="email"
                        value={form.email}
                        onChange={(event) =>
                          updateForm(
                            "email",
                            event.target.value
                          )
                        }
                        placeholder="you@example.com"
                        className={`
                          h-12
                          w-full
                          rounded-xl
                          border
                          bg-white
                          pl-11
                          pr-4
                          font-poppins
                          text-xs
                          font-medium
                          text-gray-700
                          outline-none
                          transition
                          ${
                            errors.email
                              ? "border-red-400 ring-2 ring-red-100"
                              : "border-gray-200 focus:border-[#ed1c24] focus:ring-2 focus:ring-[#ed1c24]/10"
                          }
                        `}
                      />
                    </div>

                    {errors.email && (
                      <p className="mt-1.5 font-poppins text-[10px] font-medium text-red-500">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Occasion */}
                  <div className="md:col-span-2">
                    <label
                      htmlFor="occasion"
                      className="mb-2 block font-poppins text-[10px] font-black uppercase tracking-wide text-gray-500"
                    >
                      Special Occasion
                    </label>

                    <div className="relative">
                      <select
                        id="occasion"
                        value={form.occasion}
                        onChange={(event) =>
                          updateForm(
                            "occasion",
                            event.target.value
                          )
                        }
                        className="
                          h-12
                          w-full
                          appearance-none
                          rounded-xl
                          border
                          border-gray-200
                          bg-white
                          px-4
                          pr-10
                          font-poppins
                          text-xs
                          font-medium
                          text-gray-700
                          outline-none
                          transition
                          focus:border-[#ed1c24]
                          focus:ring-2
                          focus:ring-[#ed1c24]/10
                        "
                      >
                        {OCCASIONS.map((occasion) => (
                          <option
                            key={occasion}
                            value={occasion}
                          >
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
                    <label
                      htmlFor="reservation-notes"
                      className="mb-2 block font-poppins text-[10px] font-black uppercase tracking-wide text-gray-500"
                    >
                      Special Requests{" "}
                      <span className="font-normal text-gray-300">
                        (Optional)
                      </span>
                    </label>

                    <textarea
                      id="reservation-notes"
                      rows={4}
                      maxLength={500}
                      value={form.notes}
                      onChange={(event) =>
                        updateForm(
                          "notes",
                          event.target.value
                        )
                      }
                      placeholder="Any special seating request, dietary preference or message..."
                      className="
                        w-full
                        resize-none
                        rounded-xl
                        border
                        border-gray-200
                        bg-white
                        px-4
                        py-3.5
                        font-poppins
                        text-xs
                        font-medium
                        leading-5
                        text-gray-700
                        outline-none
                        transition
                        placeholder:text-gray-300
                        focus:border-[#ed1c24]
                        focus:ring-2
                        focus:ring-[#ed1c24]/10
                      "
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

            {/* Submit - Mobile */}
            <button
              type="submit"
              disabled={submitting}
              className="
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-2xl
                bg-[#ed1c24]
                px-6
                py-4
                font-poppins
                text-xs
                font-extrabold
                text-white
                shadow-[0_10px_28px_rgba(237,28,36,0.2)]
                transition-all
                hover:bg-[#c91017]
                hover:shadow-[0_14px_32px_rgba(237,28,36,0.26)]
                active:scale-[0.99]
                disabled:cursor-not-allowed
                disabled:opacity-70
                lg:hidden
              "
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

          {/* ====================================================
              SIDEBAR
          ===================================================== */}

          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-[0_8px_35px_rgba(0,0,0,0.05)]">
              {/* Sidebar Header */}
              <div className="bg-[#171717] px-5 py-6 sm:px-6">
                <span className="font-poppins text-[9px] font-black uppercase tracking-[0.18em] text-[#f2b705]">
                  Reservation Summary
                </span>

                <h2 className="mt-2 font-poppins text-xl font-black text-white">
                  Your Table
                </h2>

                <p className="mt-1 font-poppins text-[10px] leading-5 text-white/45">
                  Review your reservation details before
                  confirming.
                </p>
              </div>

              {/* Summary */}
              <div className="p-5 sm:p-6">
                <div className="space-y-4">
                  {/* Date */}
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
                      <CalendarDays size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                        Date
                      </p>

                      <p className="mt-1 font-poppins text-xs font-bold text-gray-700">
                        {formatDate(form.date)}
                      </p>
                    </div>
                  </div>

                  {/* Time */}
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff8e8] text-[#c8922a]">
                      <Clock3 size={17} />
                    </div>

                    <div>
                      <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                        Time
                      </p>

                      <p className="mt-1 font-poppins text-xs font-bold text-gray-700">
                        {form.time}
                      </p>
                    </div>
                  </div>

                  {/* Guests */}
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <Users size={17} />
                    </div>

                    <div>
                      <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                        Guests
                      </p>

                      <p className="mt-1 font-poppins text-xs font-bold text-gray-700">
                        {form.guests}{" "}
                        {form.guests === 1
                          ? "Guest"
                          : "Guests"}
                      </p>
                    </div>
                  </div>

                  {/* Dining */}
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Utensils size={17} />
                    </div>

                    <div>
                      <p className="font-poppins text-[9px] font-bold uppercase tracking-wide text-gray-400">
                        Seating
                      </p>

                      <p className="mt-1 font-poppins text-xs font-bold text-gray-700">
                        {selectedDining.title}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="my-5 h-px bg-gray-100" />

                {/* Restaurant */}
                <div className="rounded-2xl bg-[#fafafa] p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#ed1c24] shadow-sm">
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
                  form=""
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="
                    mt-5
                    hidden
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-[#ed1c24]
                    px-5
                    py-3.5
                    font-poppins
                    text-xs
                    font-extrabold
                    text-white
                    shadow-[0_9px_22px_rgba(237,28,36,0.2)]
                    transition-all
                    hover:bg-[#c91017]
                    disabled:cursor-not-allowed
                    disabled:opacity-70
                    lg:flex
                  "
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

                {/* Note */}
                <div className="mt-4 flex items-start gap-2">
                  <Info
                    size={13}
                    className="mt-0.5 shrink-0 text-gray-300"
                  />

                  <p className="font-poppins text-[9px] leading-4 text-gray-400">
                    Your reservation request will be
                    confirmed after availability is verified by
                    our team.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Card */}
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
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24] transition hover:bg-[#ed1c24] hover:text-white"
                  aria-label="Call Lahori Darbar"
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

        {/* ======================================================
            TRUST STRIP
        ======================================================= */}

        <section className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Check size={17} />
            </div>

            <div>
              <p className="font-poppins text-xs font-black text-gray-700">
                Easy Reservation
              </p>

              <p className="mt-0.5 font-poppins text-[9px] text-gray-400">
                Quick & simple booking
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff8e8] text-[#c8922a]">
              <Clock3 size={17} />
            </div>

            <div>
              <p className="font-poppins text-xs font-black text-gray-700">
                Flexible Timing
              </p>

              <p className="mt-0.5 font-poppins text-[9px] text-gray-400">
                Multiple slots available
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24]">
              <Sparkles size={17} />
            </div>

            <div>
              <p className="font-poppins text-xs font-black text-gray-700">
                Premium Experience
              </p>

              <p className="mt-0.5 font-poppins text-[9px] text-gray-400">
                Authentic Lahori dining
              </p>
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
};

export default Reservation;