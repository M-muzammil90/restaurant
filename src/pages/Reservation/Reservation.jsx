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
   DESIGN TOKENS
============================================================ */

const display = {
  fontFamily: "'Poppins', sans-serif, serif",
};

const ui = {
  fontFamily: "'Poppins', sans-serif",
};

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
    description: "Air-conditioned, comfortable seating",
  },
  {
    id: "outdoor",
    title: "Outdoor Dining",
    description: "Open air, relaxed evening atmosphere",
  },
  {
    id: "private",
    title: "Private Dining",
    description: "A closed room for special occasions",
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

const getToday = () => new Date().toISOString().split("T")[0];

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
   JALI PATTERN
============================================================ */

const JaliPattern = ({
  id,
  stroke = "#ffffff",
  opacity = 0.14,
}) => (
  <svg width="0" height="0" className="absolute">
    <defs>
      <pattern
        id={id}
        width="46"
        height="46"
        patternUnits="userSpaceOnUse"
      >
        <g
          fill="none"
          stroke={stroke}
          strokeWidth="1.1"
          opacity={opacity}
        >
          <path d="M23 0 L46 23 L23 46 L0 23 Z" />
          <circle cx="23" cy="23" r="9" />
          <path d="M23 4 L42 23 L23 42 L4 23 Z" />
        </g>
      </pattern>
    </defs>
  </svg>
);

const JaliRule = () => (
  <div className="flex items-center gap-3" aria-hidden="true">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#e7ddc9] to-transparent" />

    <svg
      width="20"
      height="20"
      viewBox="0 0 46 46"
      className="shrink-0 text-[#c8922a]"
    >
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M23 2 L44 23 L23 44 L2 23 Z" />
        <circle cx="23" cy="23" r="7" />
      </g>
    </svg>

    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#e7ddc9] to-transparent" />
  </div>
);

/* ============================================================
   REUSABLE COMPONENTS
============================================================ */

const SectionHeader = ({
  index,
  total,
  title,
  description,
}) => (
  <div className="flex items-center gap-4">
    <div className="flex shrink-0 flex-col items-center">
      <span
        style={display}
        className="text-3xl font-semibold leading-none text-[#ed1c24]"
      >
        {index}
      </span>

      <span className="mt-1 font-poppins text-[8px] font-bold uppercase tracking-[0.2em] text-gray-300">
        of {total}
      </span>
    </div>

    <div className="h-9 w-px bg-[#efe5d3]" />

    <div>
      <h2
        style={display}
        className="text-lg font-semibold text-[#171717] sm:text-xl"
      >
        {title}
      </h2>

      <p className="mt-0.5 font-poppins text-[10px] leading-5 text-gray-400">
        {description}
      </p>
    </div>
  </div>
);

const FieldLabel = ({ children, htmlFor }) => (
  <label
    htmlFor={htmlFor}
    className="mb-2 block font-poppins text-[10px] font-black uppercase tracking-[0.08em] text-gray-500"
  >
    {children}
  </label>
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

  /* ============================================================
     AUTH USER
  ============================================================ */

  useEffect(() => {
    if (!user) return;

    setForm((prev) => ({
      ...prev,
      name: prev.name || user.name || "",
      email: prev.email || user.email || "",
      phone: prev.phone || user.phone || "",
    }));
  }, [user]);

  /* ============================================================
     FORM HELPERS
  ============================================================ */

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

  /* ============================================================
     VALIDATION
  ============================================================ */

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
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email =
        "Please enter a valid email address.";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (
      form.phone.replace(/\D/g, "").length < 10
    ) {
      newErrors.phone =
        "Please enter a valid phone number.";
    }

    if (!form.guests || form.guests < 1) {
      newErrors.guests =
        "At least one guest is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  /* ============================================================
     SUBMIT
  ============================================================ */

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setSubmitting(true);

    try {
      // Replace with your real API later:
      // await axios.post("/api/reservations", form);

      await new Promise((resolve) =>
        setTimeout(resolve, 1400)
      );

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

  /* ============================================================
     NEW RESERVATION
  ============================================================ */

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

  const selectedDining = useMemo(
    () =>
      DINING_OPTIONS.find(
        (item) => item.id === form.dining
      ) || DINING_OPTIONS[0],
    [form.dining]
  );

  /* ============================================================
     SUCCESS SCREEN
  ============================================================ */

  if (success) {
    return (
      <main className="min-h-screen bg-[#fdf7ef] pb-20 pt-28 sm:pt-32">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="relative overflow-hidden rounded-[32px] border border-[#efe5d3] bg-white px-5 py-12 text-center shadow-[0_25px_80px_rgba(23,23,23,0.08)] sm:px-12 sm:py-16">

              <JaliPattern
                id="jali-success"
                stroke="#ed1c24"
                opacity={0.05}
              />

              <svg className="pointer-events-none absolute inset-0 h-full w-full">
                <rect
                  width="100%"
                  height="100%"
                  fill="url(#jali-success)"
                />
              </svg>

              <div className="relative z-10">

                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[30px] bg-emerald-50 text-emerald-500 shadow-[0_15px_40px_rgba(16,185,129,0.12)]">
                  <CheckCircle2
                    size={48}
                    strokeWidth={1.8}
                  />
                </div>

                <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#fff8e8] px-4 py-2 font-poppins text-[9px] font-black uppercase tracking-[0.16em] text-[#b47c16]">
                  <Sparkles size={12} />
                  Reservation Confirmed
                </div>

                <h1
                  style={display}
                  className="mt-5 text-4xl font-semibold tracking-tight text-[#171717] sm:text-5xl"
                >
                  Your table is set.
                </h1>

                <p className="mx-auto mt-4 max-w-xl font-poppins text-sm leading-7 text-gray-400">
                  Thank you for choosing Lahori Darbar.
                  We look forward to welcoming you and
                  making the evening memorable.
                </p>

                <div className="mx-auto mt-8 max-w-sm rounded-2xl border border-[#efe5d3] bg-[#fdf7ef] p-5">
                  <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.16em] text-gray-400">
                    Reservation Number
                  </p>

                  <p
                    style={display}
                    className="mt-2 text-2xl font-semibold tracking-[0.06em] text-[#ed1c24]"
                  >
                    {reservationId}
                  </p>
                </div>

                <div className="mx-auto mt-5 max-w-xl overflow-hidden rounded-2xl border border-[#efe5d3] bg-white text-left">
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
                        form.guests === 1
                          ? "Guest"
                          : "Guests"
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
    <main className="min-h-screen bg-[#fdf7ef] pb-20 pt-20 font-poppins sm:pt-24">

      {/* ======================================================
          HERO
      ======================================================= */}

      <section className="relative isolate overflow-hidden bg-[#171717]">

        {/* HERO BACKGROUND IMAGE */}
        <div className="absolute inset-0 -z-30">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2200&q=85"
            alt="Restaurant dining experience"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 -z-20 bg-black/30" />

        {/* LEFT DARK GRADIENT */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />

        {/* BOTTOM GRADIENT */}
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-black/70 to-transparent" />

        {/* WARM RED GLOW */}
        <div className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-96 w-96 rounded-full bg-[#ed1c24]/20 blur-[120px]" />

        {/* GOLD GLOW */}
        <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#c8922a]/15 blur-[120px]" />

        {/* JALI */}
        <JaliPattern
          id="jali-hero"
          stroke="#ffffff"
          opacity={0.06}
        />

        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <rect
            width="100%"
            height="100%"
            fill="url(#jali-hero)"
          />
        </svg>

        <Container>
          <div className="relative flex min-h-[560px] items-center py-20 sm:min-h-[620px] lg:min-h-[650px]">

            {/* HERO CONTENT */}
            <div className="relative z-10 max-w-3xl">

              {/* BADGE */}
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/25 px-4 py-2.5 shadow-lg backdrop-blur-md">

                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ed1c24]">
                  <CalendarDays
                    size={13}
                    className="text-white"
                  />
                </span>

                <span className="font-poppins text-[9px] font-bold uppercase tracking-[0.22em] text-white/85">
                  Table Reservations
                </span>

                <span className="h-1 w-1 rounded-full bg-[#c8922a]" />

                <span className="font-poppins text-[9px] font-semibold text-[#f2c76b]">
                  Lahori Darbar
                </span>
              </div>

              {/* HERO HEADING */}
              <h1
                style={display}
                className="max-w-3xl text-[46px] font-semibold leading-[0.98] tracking-[-0.025em] text-white sm:text-[62px] lg:text-[76px] xl:text-[82px]"
              >
                Reserve a seat

                <span className="mt-2 block text-[#ed1c24]">
                  at the Darbar.
                </span>
              </h1>

              {/* HERO DESCRIPTION */}
              <p className="mt-7 max-w-xl font-poppins text-sm font-normal leading-7 text-white/70 sm:text-base sm:leading-8">
                A table, held for you, filled with the
                flavours of Lahore — warm hospitality,
                authentic cooking, and an evening worth
                slowing down for.
              </p>

              {/* HERO FEATURES */}
              <div className="mt-8 flex flex-wrap gap-3">

                <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-md">
                  <CheckCircle2
                    size={15}
                    className="text-[#ed1c24]"
                  />

                  <span className="font-poppins text-[10px] font-semibold text-white/85">
                    Easy Booking
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-md">
                  <Clock3
                    size={15}
                    className="text-[#c8922a]"
                  />

                  <span className="font-poppins text-[10px] font-semibold text-white/85">
                    Open Daily, 11 AM – 12 AM
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-md">
                  <Users
                    size={15}
                    className="text-[#ed1c24]"
                  />

                  <span className="font-poppins text-[10px] font-semibold text-white/85">
                    Families & Groups
                  </span>
                </div>
              </div>

              {/* CTA BUTTONS */}
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">

                <a
                  href="#reservation-form"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#ed1c24] px-7 py-4 font-poppins text-xs font-extrabold text-white shadow-[0_15px_40px_rgba(237,28,36,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d71920] hover:shadow-[0_18px_45px_rgba(237,28,36,0.4)]"
                >
                  Reserve Your Table

                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>

                <a
                  href="tel:111666111"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-black/20 px-7 py-4 font-poppins text-xs font-extrabold text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/10"
                >
                  <Phone size={15} />
                  Call Restaurant
                </a>
              </div>
            </div>

            {/* FLOATING INFO CARD */}
            <div className="absolute bottom-10 right-0 z-10 hidden w-[300px] lg:block">

              <div className="rounded-[24px] border border-white/15 bg-black/35 p-5 shadow-2xl backdrop-blur-xl">

                <div className="flex items-center gap-3">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ed1c24] text-white shadow-lg">
                    <Utensils size={19} />
                  </div>

                  <div>
                    <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.15em] text-[#f2c76b]">
                      Dining Experience
                    </p>

                    <p
                      style={display}
                      className="mt-0.5 text-base font-semibold text-white"
                    >
                      Authentic Lahori Taste
                    </p>
                  </div>
                </div>

                <div className="my-4 h-px bg-white/10" />

                <div className="grid grid-cols-2 gap-3">

                  <div>
                    <p className="font-poppins text-[9px] uppercase tracking-wide text-white/40">
                      Opening Hours
                    </p>

                    <p className="mt-1 font-poppins text-[10px] font-bold text-white/85">
                      11 AM – 12 AM
                    </p>
                  </div>

                  <div>
                    <p className="font-poppins text-[9px] uppercase tracking-wide text-white/40">
                      Location
                    </p>

                    <p className="mt-1 font-poppins text-[10px] font-bold text-white/85">
                      Gulberg, Lahore
                    </p>
                  </div>

                </div>
              </div>

              <div className="mt-4 flex items-center justify-end gap-3">
                <span className="h-px w-10 bg-[#ed1c24]" />

                <span className="font-poppins text-[9px] font-bold uppercase tracking-[0.25em] text-white/50">
                  Taste • Tradition • Together
                </span>
              </div>

            </div>
          </div>
        </Container>
      </section>

      {/* ======================================================
          PAGE CONTENT
      ======================================================= */}

      <Container>

        {/* PAGE INTRO */}
        <section className="relative z-10 -mt-8 mb-10">

          <div className="rounded-[24px] border border-[#efe5d3] bg-white p-5 shadow-[0_15px_50px_rgba(23,23,23,0.06)] sm:p-6">

            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

              <div>

                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#ed1c24]" />

                  <span className="font-poppins text-[9px] font-black uppercase tracking-[0.18em] text-[#ed1c24]">
                    Table Reservations
                  </span>
                </div>

                <h2
                  style={display}
                  className="mt-2 text-2xl font-semibold text-[#171717] sm:text-3xl"
                >
                  Plan your evening
                </h2>

                <p className="mt-1 max-w-2xl font-poppins text-xs leading-6 text-gray-400">
                  Choose your date, time, guests and
                  preferred seating. We'll take care of the
                  rest.
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3 rounded-2xl bg-[#fdf7ef] px-4 py-3">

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

        {/* MAIN GRID */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_370px] xl:grid-cols-[minmax(0,1fr)_400px]">

          {/* ==================================================
              FORM
          ================================================== */}

          <form
            id="reservation-form"
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* STEP 1 */}
            <section className="overflow-hidden rounded-[28px] border border-[#efe5d3] bg-white shadow-[0_8px_35px_rgba(23,23,23,0.035)]">

              <div className="border-b border-[#f1e9d9] px-5 py-5 sm:px-7">
                <SectionHeader
                  index="1"
                  total="3"
                  title="Choose Date & Time"
                  description="Select when you'd like to dine with us."
                />
              </div>

              <div className="p-5 sm:p-7">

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
                      const selected =
                        form.time === time;

                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() =>
                            updateForm("time", time)
                          }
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

            {/* STEP 2 */}
            <section className="overflow-hidden rounded-[28px] border border-[#efe5d3] bg-white shadow-[0_8px_35px_rgba(23,23,23,0.035)]">

              <div className="border-b border-[#f1e9d9] px-5 py-5 sm:px-7">
                <SectionHeader
                  index="2"
                  total="3"
                  title="Guests & Seating"
                  description="Tell us how many guests are joining you."
                />
              </div>

              <div className="p-5 sm:p-7">

                <div>
                  <FieldLabel>
                    Number of Guests
                  </FieldLabel>

                  <div className="flex items-center justify-between rounded-2xl border border-gray-200 bg-[#fdf7ef] p-3.5">

                    <div className="flex items-center gap-3">

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#ed1c24] shadow-sm">
                        <Users size={18} />
                      </div>

                      <div>
                        <p className="font-poppins text-xs font-black text-gray-700">
                          {form.guests}{" "}
                          {form.guests === 1
                            ? "Guest"
                            : "Guests"}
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

                <div className="mt-7">

                  <FieldLabel>
                    Dining Preference
                  </FieldLabel>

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

            {/* STEP 3 */}
            <section className="overflow-hidden rounded-[28px] border border-[#efe5d3] bg-white shadow-[0_8px_35px_rgba(23,23,23,0.035)]">

              <div className="border-b border-[#f1e9d9] px-5 py-5 sm:px-7">
                <SectionHeader
                  index="3"
                  total="3"
                  title="Your Details"
                  description="We'll use these details to confirm your reservation."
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
                      to automatically use your saved
                      information.
                    </p>
                  </div>
                )}

                <div className="grid gap-5 md:grid-cols-2">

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
                        updateForm(
                          "notes",
                          e.target.value
                        )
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

            {/* MOBILE CTA */}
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

            <div className="overflow-hidden rounded-[28px] border border-[#efe5d3] bg-white shadow-[0_10px_40px_rgba(23,23,23,0.06)]">

              <div className="relative overflow-hidden bg-[#171717] px-5 py-6 sm:px-6">

                <JaliPattern
                  id="jali-sidebar"
                  stroke="#ffffff"
                  opacity={0.08}
                />

                <svg className="pointer-events-none absolute inset-0 h-full w-full">
                  <rect
                    width="100%"
                    height="100%"
                    fill="url(#jali-sidebar)"
                  />
                </svg>

                <span className="relative font-poppins text-[9px] font-black uppercase tracking-[0.18em] text-[#f2b705]">
                  Reservation Summary
                </span>

                <h2
                  style={display}
                  className="relative mt-2 text-xl font-semibold text-white"
                >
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
                      form.guests === 1
                        ? "Guest"
                        : "Guests"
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

                <div className="my-6">
                  <JaliRule />
                </div>

                <div className="rounded-2xl bg-[#fdf7ef] p-4">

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
                    Your reservation request will be
                    confirmed after availability is verified
                    by our team.
                  </p>
                </div>
              </div>
            </div>

            {/* HELP CARD */}
            <div className="mt-4 rounded-2xl border border-[#efe5d3] bg-white p-4">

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
                style={display}
                className="mt-3 block text-sm font-semibold text-[#ed1c24]"
              >
                111-666-111
              </a>
            </div>
          </aside>
        </div>

        {/* ====================================================
            TRUST STRIP
        ===================================================== */}

        <section className="mt-10">

          <JaliRule />

          <div className="mt-6 grid gap-3 sm:grid-cols-3">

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

          </div>
        </section>

      </Container>
    </main>
  );
};

export default Reservation;