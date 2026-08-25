import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Lock, Mail, User } from "lucide-react";
import { useState } from "react";
import Container from "../../components/common/Container";

const Register = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleRegister = (e) => {
    e.preventDefault();

    // Basic validation
    if (!data.name || !data.email || !data.password) {
      setError("Please fill in all fields.");
      return;
    }

    if (data.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // Registration successful
    console.log("Register Data:", data);

    // Go to Login
    navigate("/login");
  };

  return (
    <main className="min-h-screen bg-[#fffaf7] font-poppins">
      <Container>
        <div className="flex min-h-screen items-center justify-center px-4 py-24">

          {/* Register Card */}
          <div className="w-full max-w-[420px] rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-7">

            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-black tracking-tight text-[#171717]">
                Create your account
              </h1>

              <p className="mt-1.5 text-xs text-gray-400">
                Sign up to order your favourite meals faster.
              </p>
            </div>

            {/* Form */}
            <form
              onSubmit={handleRegister}
              className="space-y-4"
            >

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-[11px] font-bold text-[#171717]"
                >
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={data.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-xs text-[#171717] outline-none transition placeholder:text-gray-400 focus:border-[#ed1c24] focus:ring-2 focus:ring-[#ed1c24]/10"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-[11px] font-bold text-[#171717]"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={data.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-xs text-[#171717] outline-none transition placeholder:text-gray-400 focus:border-[#ed1c24] focus:ring-2 focus:ring-[#ed1c24]/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-[11px] font-bold text-[#171717]"
                >
                  Password
                </label>

                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={data.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-xs text-[#171717] outline-none transition placeholder:text-gray-400 focus:border-[#ed1c24] focus:ring-2 focus:ring-[#ed1c24]/10"
                  />
                </div>
              </div>

              {/* Error */}
              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-[11px] font-medium text-[#ed1c24]">
                  {error}
                </p>
              )}

              {/* Terms */}
              <div className="flex items-start gap-2">
                <input
                  id="terms"
                  type="checkbox"
                  className="mt-0.5 h-3.5 w-3.5 accent-[#ed1c24]"
                />

                <label
                  htmlFor="terms"
                  className="text-[10px] leading-4 text-gray-400"
                >
                  I agree to the{" "}
                  <span className="font-semibold text-[#ed1c24]">
                    Terms & Conditions
                  </span>{" "}
                  and Privacy Policy.
                </label>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="group flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#ed1c24] text-xs font-extrabold text-white shadow-[0_8px_20px_rgba(237,28,36,0.18)] transition hover:bg-[#c91017] active:scale-[0.99]"
              >
                Create Account

                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </form>

            {/* Login */}
            <div className="mt-5 border-t border-gray-100 pt-4 text-center">
              <p className="text-[11px] text-gray-400">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-bold text-[#ed1c24] transition hover:text-[#c91017]"
                >
                  Sign in
                </Link>
              </p>
            </div>

          </div>
        </div>
      </Container>
    </main>
  );
};

export default Register;