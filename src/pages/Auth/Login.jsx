import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UtensilsCrossed,
  Check,
} from "lucide-react";

import Container from "../../components/common/Container";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Login Data:", formData);
  };

  return (
    <main className="min-h-screen bg-white font-sans text-[#171717]">
      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#171717] py-20 sm:py-24">

        {/* =====================================================
            BACKGROUND DECORATION
        ====================================================== */}

        <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[#ed1c24]/20 blur-[120px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#ed1c24]/10 blur-[130px]" />

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.02] blur-[100px]" />

        <Container>
          <div className="relative mx-auto grid max-w-5xl overflow-hidden rounded-[28px] border border-white/10 bg-white shadow-2xl lg:grid-cols-[0.9fr_1.1fr]">

            {/* =====================================================
                LEFT BRAND PANEL
            ====================================================== */}

            <div className="relative hidden overflow-hidden bg-[#ed1c24] lg:block">

              {/* Decorative circles */}

              <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/10" />

              <div className="absolute -right-28 bottom-10 h-80 w-80 rounded-full border border-white/10" />

              <div className="absolute left-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-black/10 blur-3xl" />

              <div className="relative z-10 flex min-h-[650px] flex-col justify-between p-12">

                {/* Brand */}

                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#ed1c24] shadow-lg">
                    <UtensilsCrossed size={19} />
                  </div>

                  <div>
                    <p className="text-lg font-black text-white">
                      Lahori Darbar
                    </p>

                    <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/60">
                      Restaurant
                    </p>
                  </div>
                </div>

                {/* Main content */}

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.28em] text-white/60">
                    Welcome Back
                  </p>

                  <h1 className="mt-5 max-w-sm text-5xl font-black leading-[1.02] tracking-[-2px] text-white">
                    Your table is
                    <span className="block text-black/80">
                      waiting.
                    </span>
                  </h1>

                  <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
                    Sign in to continue ordering your favourite dishes,
                    manage reservations and keep track of your orders.
                  </p>
                </div>

                {/* Features */}

                <div className="space-y-4">

                  {[
                    "Fast and secure checkout",
                    "Track your orders",
                    "Manage your reservations",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 border-t border-white/15 pt-4"
                    >
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-black/15">
                        <Check size={12} className="text-white" />
                      </div>

                      <span className="text-xs font-semibold text-white/70">
                        {item}
                      </span>
                    </div>
                  ))}

                </div>
              </div>
            </div>

            {/* =====================================================
                LOGIN FORM
            ====================================================== */}

            <div className="px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">

              {/* Mobile brand */}

              <div className="mb-9 flex items-center gap-3 lg:hidden">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ed1c24] text-white">
                  <UtensilsCrossed size={17} />
                </div>

                <div>
                  <p className="text-base font-black text-[#171717]">
                    Lahori Darbar
                  </p>

                  <p className="text-[8px] font-black uppercase tracking-[0.2em] text-[#ed1c24]">
                    Restaurant
                  </p>
                </div>

              </div>

              {/* Heading */}

              <div>

                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#ed1c24]">
                  Member Login
                </p>

                <h2 className="mt-3 text-4xl font-black leading-tight tracking-[-1.5px] text-[#171717] sm:text-5xl">
                  Welcome back.
                </h2>

                <p className="mt-3 max-w-md text-sm leading-6 text-gray-400">
                  Sign in to your account and continue your dining
                  experience with us.
                </p>

              </div>

              {/* =====================================================
                  FORM
              ====================================================== */}

              <form
                onSubmit={handleSubmit}
                className="mt-9 space-y-5"
              >

                {/* Email */}

                <div>

                  <label className="mb-2 block text-[10px] font-black uppercase tracking-wider text-[#171717]/60">
                    Email Address
                  </label>

                  <div className="relative">

                    <Mail
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      autoComplete="email"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-11 py-4 text-sm text-[#171717] outline-none transition placeholder:text-gray-400 focus:border-[#ed1c24] focus:bg-white focus:ring-4 focus:ring-[#ed1c24]/10"
                    />

                  </div>

                </div>

                {/* Password */}

                <div>

                  <div className="mb-2 flex items-center justify-between">

                    <label className="block text-[10px] font-black uppercase tracking-wider text-[#171717]/60">
                      Password
                    </label>

                    <Link
                      to="/forgot-password"
                      className="text-[10px] font-bold text-[#ed1c24] transition hover:text-[#b90f15]"
                    >
                      Forgot Password?
                    </Link>

                  </div>

                  <div className="relative">

                    <LockKeyhole
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      required
                      autoComplete="current-password"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-11 py-4 pr-12 text-sm text-[#171717] outline-none transition placeholder:text-gray-400 focus:border-[#ed1c24] focus:bg-white focus:ring-4 focus:ring-[#ed1c24]/10"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword((prev) => !prev)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#ed1c24]"
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>

                  </div>

                </div>

                {/* Remember */}

                <label className="flex cursor-pointer items-center gap-3">

                  <input
                    type="checkbox"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleChange}
                    className="h-4 w-4 cursor-pointer accent-[#ed1c24]"
                  />

                  <span className="text-xs font-medium text-gray-500">
                    Remember me
                  </span>

                </label>

                {/* Submit */}

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#ed1c24] px-6 py-4 text-[11px] font-black uppercase tracking-[0.14em] text-white shadow-[0_12px_30px_rgba(237,28,36,0.20)] transition duration-300 hover:bg-[#c91017] hover:shadow-[0_16px_35px_rgba(237,28,36,0.28)]"
                >
                  Sign In

                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

              </form>

              {/* =====================================================
                  DIVIDER
              ====================================================== */}

              <div className="my-7 flex items-center gap-4">

                <div className="h-px flex-1 bg-gray-100" />

                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-gray-300">
                  New here?
                </span>

                <div className="h-px flex-1 bg-gray-100" />

              </div>

              {/* Register */}

              <Link
                to="/register"
                className="flex w-full items-center justify-center rounded-xl border border-[#171717]/10 bg-white px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#171717] transition hover:border-[#ed1c24] hover:text-[#ed1c24]"
              >
                Create An Account
              </Link>

              {/* Bottom */}

              <p className="mt-6 text-center text-[10px] leading-5 text-gray-400">
                By continuing, you agree to our{" "}
                <Link
                  to="/terms"
                  className="font-bold text-[#ed1c24] hover:underline"
                >
                  Terms
                </Link>{" "}
                and{" "}
                <Link
                  to="/privacy"
                  className="font-bold text-[#ed1c24] hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>

            </div>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default Login;