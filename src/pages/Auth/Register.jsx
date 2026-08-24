import { Link } from "react-router-dom";
import { ArrowRight, Lock, Mail, User } from "lucide-react";
import Container from "../../components/common/Container";

const Register = () => {
  return (
    <main className="min-h-screen bg-[#fffaf7] font-poppins">
      <Container>
        <div className="flex min-h-[calc(100vh-80px)] items-center justify-center py-10">
          {/* Register Card */}
          <div className="w-full max-w-[430px] rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_15px_50px_rgba(0,0,0,0.06)] sm:p-8">
            
            {/* Heading */}
            <div className="mb-7">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#ed1c24]">
                <User size={19} className="text-white" />
              </div>

              <h1 className="text-2xl font-black tracking-tight text-[#171717]">
                Create your account
              </h1>

              <p className="mt-1.5 text-xs text-gray-400">
                Sign up to order your favourite meals faster.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-4">
              {/* Full Name */}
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
                    type="text"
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
                    type="email"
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
                    type="password"
                    placeholder="Create a password"
                    className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-xs text-[#171717] outline-none transition placeholder:text-gray-400 focus:border-[#ed1c24] focus:ring-2 focus:ring-[#ed1c24]/10"
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-1.5 block text-[11px] font-bold text-[#171717]"
                >
                  Confirm Password
                </label>

                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-2 pt-1">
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

              {/* Register Button */}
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
            <div className="mt-6 border-t border-gray-100 pt-5 text-center">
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