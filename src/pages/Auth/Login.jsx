import { Link } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";

const Login = ({ isOpen, onClose }) => {
  const { login, loading } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  /* =========================================================
     BODY SCROLL LOCK + ESCAPE
  ========================================================= */

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  /* =========================================================
     DON'T RENDER WHEN CLOSED
  ========================================================= */

  if (!isOpen) {
    return null;
  }

  /* =========================================================
     INPUT CHANGE
  ========================================================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  /* =========================================================
     LOGIN
  ========================================================= */

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    try {
      console.log("Login Data:", formData);

      // IMPORTANT:
      // AuthContext ka login function call hoga
      const loggedInUser = await login(
        formData.email,
        formData.password
      );

      console.log("Logged In User:", loggedInUser);

      // Form reset
      setFormData({
        email: "",
        password: "",
      });

      setShowPassword(false);

      // Popup close
      onClose();
    } catch (error) {
      console.error("Login Error:", error);

      setError(
        error?.message ||
          "Unable to login. Please try again."
      );
    }
  };

  /* =========================================================
     OVERLAY CLICK
  ========================================================= */

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      onMouseDown={handleOverlayClick}
      className="
        fixed
        inset-0
        z-[9999]
        flex
        items-center
        justify-center
        bg-black/55
        px-4
        py-6
        backdrop-blur-sm
      "
    >
      {/* Background Glow */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[350px]
          w-[350px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#ed1c24]/10
          blur-[100px]
        "
      />

      {/* =====================================================
          LOGIN CARD
      ====================================================== */}

      <div
        className="
          relative
          z-10
          w-full
          max-w-[410px]
          rounded-2xl
          border
          border-white/70
          bg-white
          px-6
          py-6
          shadow-[0_25px_80px_rgba(0,0,0,0.25)]
          sm:px-8
          sm:py-7
        "
      >
        {/* CLOSE BUTTON */}

        <button
          type="button"
          onClick={onClose}
          className="
            absolute
            right-4
            top-4
            flex
            h-8
            w-8
            items-center
            justify-center
            rounded-full
            bg-gray-100
            text-gray-500
            transition
            duration-200
            hover:bg-[#ed1c24]
            hover:text-white
          "
          aria-label="Close login"
        >
          <X size={17} />
        </button>

        {/* HEADER */}

        <div className="mb-6 pr-8">
          <div
            className="
              mb-3
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              bg-[#ed1c24]/10
              text-[#ed1c24]
            "
          >
            <LockKeyhole size={19} />
          </div>

          <h1
            className="
              font-poppins
              text-[26px]
              font-extrabold
              tracking-tight
              text-[#171717]
            "
          >
            Welcome Back
          </h1>

          <p
            className="
              mt-1.5
              font-poppins
              text-[12px]
              leading-5
              text-gray-400
            "
          >
            Login to continue to your Lahori Darbar
            account.
          </p>
        </div>

        {/* ERROR */}

        {error && (
          <div
            className="
              mb-4
              rounded-lg
              border
              border-red-100
              bg-red-50
              px-3
              py-2.5
              font-poppins
              text-[11px]
              font-medium
              text-red-600
            "
          >
            {error}
          </div>
        )}

        {/* =====================================================
            FORM
        ====================================================== */}

        <form
          onSubmit={handleLogin}
          className="space-y-4"
        >
          {/* EMAIL */}

          <div>
            <label
              htmlFor="login-email"
              className="
                mb-1.5
                block
                font-poppins
                text-[11px]
                font-bold
                text-[#171717]
              "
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
                id="login-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={loading}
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
                  font-poppins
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
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              />
            </div>
          </div>

          {/* PASSWORD */}

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="login-password"
                className="
                  font-poppins
                  text-[11px]
                  font-bold
                  text-[#171717]
                "
              >
                Password
              </label>

              <button
                type="button"
                disabled={loading}
                onClick={() =>
                  console.log(
                    "Forgot password clicked"
                  )
                }
                className="
                  font-poppins
                  text-[10px]
                  font-semibold
                  text-[#ed1c24]
                  transition
                  hover:text-[#c91017]
                  disabled:opacity-50
                "
              >
                Forgot Password?
              </button>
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
                id="login-password"
                name="password"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                value={formData.password}
                onChange={handleChange}
                required
                disabled={loading}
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
                  font-poppins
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
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              />

              {/* SHOW PASSWORD */}

              <button
                type="button"
                disabled={loading}
                onClick={() =>
                  setShowPassword(
                    (prev) => !prev
                  )
                }
                className="
                  absolute
                  right-3
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                  transition
                  hover:text-[#ed1c24]
                  disabled:opacity-50
                "
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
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

          {/* REMEMBER */}

          <div className="flex items-center gap-2 pt-0.5">
            <input
              id="remember-login"
              type="checkbox"
              disabled={loading}
              className="
                h-3.5
                w-3.5
                cursor-pointer
                accent-[#ed1c24]
              "
            />

            <label
              htmlFor="remember-login"
              className="
                cursor-pointer
                font-poppins
                text-[10px]
                text-gray-400
              "
            >
              Remember me
            </label>
          </div>

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            disabled={loading}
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
              font-poppins
              text-xs
              font-bold
              text-white
              shadow-[0_8px_20px_rgba(237,28,36,0.18)]
              transition
              duration-200
              hover:bg-[#c91017]
              hover:shadow-[0_10px_25px_rgba(237,28,36,0.25)]
              active:scale-[0.99]
              disabled:cursor-not-allowed
              disabled:opacity-70
            "
          >
            {loading ? (
              <>
                <span
                  className="
                    h-4
                    w-4
                    animate-spin
                    rounded-full
                    border-2
                    border-white/30
                    border-t-white
                  "
                />

                Logging in...
              </>
            ) : (
              <>
                Login

                <ArrowRight
                  size={15}
                  className="
                    transition-transform
                    duration-200
                    group-hover:translate-x-1
                  "
                />
              </>
            )}
          </button>
        </form>

        {/* REGISTER */}

        <div
          className="
            mt-5
            border-t
            border-gray-100
            pt-4
            text-center
          "
        >
          <p
            className="
              font-poppins
              text-[11px]
              text-gray-400
            "
          >
            Don't have an account?{" "}

            <Link
              to="/register"
              onClick={onClose}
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
    </div>
  );
};

export default Login;