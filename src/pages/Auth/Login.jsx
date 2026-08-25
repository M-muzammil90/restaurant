import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // Backend API yahan baad mein connect karenge
    console.log("Login Data:", formData);

    // Temporary navigation
    navigate("/");
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f7f7] px-4 py-16 font-poppins mt-15">

      {/* Background Shadow / Glow */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#ed1c24]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[420px] w-[420px] rounded-full bg-[#ed1c24]/10 blur-[120px]" />

      {/* Login Card */}
      <div
        className="
          relative
          w-full
          max-w-[410px]
          rounded-2xl
          border
          border-gray-200
          bg-white
          px-6
          py-7
          shadow-[0_20px_60px_rgba(0,0,0,0.10)]
          sm:px-8
          sm:py-8
        "
      >

        {/* Heading */}
        <div className="mb-7">
          <h1 className="text-[28px] font-extrabold tracking-tight text-[#171717]">
            Welcome Back
          </h1>

          <p className="mt-1.5 text-[13px] text-gray-400">
            Login to continue to your account.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">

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
                strokeWidth={2}
                className="
                  absolute
                  left-3.5
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                "
              />

              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                className="
                  h-11
                  w-full
                  rounded-lg
                  border
                  border-gray-200
                  bg-gray-50
                  pl-10
                  pr-3
                  text-xs
                  text-[#171717]
                  outline-none
                  transition
                  duration-200
                  placeholder:text-gray-400
                  hover:border-gray-300
                  focus:border-[#ed1c24]
                  focus:bg-white
                  focus:ring-2
                  focus:ring-[#ed1c24]/10
                "
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="password"
                className="text-[11px] font-bold text-[#171717]"
              >
                Password
              </label>

              <Link
                to="/forgot-password"
                className="
                  text-[10px]
                  font-semibold
                  text-[#ed1c24]
                  transition
                  hover:text-[#c91017]
                "
              >
                Forgot Password?
              </Link>
            </div>

            <div className="relative">
              <LockKeyhole
                size={16}
                strokeWidth={2}
                className="
                  absolute
                  left-3.5
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                "
              />

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
                className="
                  h-11
                  w-full
                  rounded-lg
                  border
                  border-gray-200
                  bg-gray-50
                  pl-10
                  pr-10
                  text-xs
                  text-[#171717]
                  outline-none
                  transition
                  duration-200
                  placeholder:text-gray-400
                  hover:border-gray-300
                  focus:border-[#ed1c24]
                  focus:bg-white
                  focus:ring-2
                  focus:ring-[#ed1c24]/10
                "
              />

              {/* Show Password */}
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="
                  absolute
                  right-3
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                  transition
                  hover:text-[#ed1c24]
                "
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={16} />
                ) : (
                  <Eye size={16} />
                )}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-2 pt-1">
            <input
              id="remember"
              type="checkbox"
              className="h-3.5 w-3.5 cursor-pointer accent-[#ed1c24]"
            />

            <label
              htmlFor="remember"
              className="cursor-pointer text-[10px] text-gray-400"
            >
              Remember me
            </label>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="
              group
              flex
              h-11
              w-full
              items-center
              justify-center
              gap-2
              rounded-lg
              bg-[#ed1c24]
              text-xs
              font-bold
              text-white
              shadow-[0_8px_20px_rgba(237,28,36,0.18)]
              transition
              duration-200
              hover:bg-[#c91017]
              hover:shadow-[0_10px_25px_rgba(237,28,36,0.25)]
              active:scale-[0.99]
            "
          >
            Login

            <ArrowRight
              size={15}
              className="
                transition-transform
                duration-200
                group-hover:translate-x-1
              "
            />
          </button>
        </form>

        {/* Register */}
        <div className="mt-6 border-t border-gray-100 pt-5 text-center">
          <p className="text-[11px] text-gray-400">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="
                font-bold
                text-[#ed1c24]
                transition
                hover:text-[#c91017]
              "
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Login;