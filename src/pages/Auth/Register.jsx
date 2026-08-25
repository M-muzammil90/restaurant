// src/pages/Register.jsx

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Lock,
  Mail,
  User,
  Eye,
  EyeOff,
  Sparkles,
  X,
  ShieldCheck,
  Loader2,
} from "lucide-react";

const Register = ({ isOpen = true, onClose }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    agreeTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    if (!loading && onClose) onClose();
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (error) setError("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) return setError("Please enter your full name.");
    if (!formData.email.trim()) return setError("Please enter your email address.");
    if (!formData.password) return setError("Please enter your password.");
    if (formData.password.length < 6) return setError("Password must be at least 6 characters long.");
    if (!formData.agreeTerms) return setError("Please accept the Terms & Conditions.");

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      console.log("Registered User Data:", formData);

      if (onClose) onClose();
      navigate("/login");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    // Fixed container: Screen se bahar flow nahi hone dega
    <div className="fixed inset-0 z-[9999] flex h-screen w-screen items-center justify-center overflow-hidden bg-black/60 p-3 backdrop-blur-md">
      
      {/* Card Wrapper */}
      <div className="relative w-full max-w-[390px]">
        
        <div className="relative w-full overflow-hidden rounded-3xl border border-gray-100 bg-white p-5 shadow-2xl sm:p-6">
          
          {/* Close Button */}
          {onClose && (
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              aria-label="Close registration"
              className="absolute right-3.5 top-3.5 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-all hover:bg-[#ed1c24] hover:text-white active:scale-95 disabled:opacity-50"
            >
              <X size={15} strokeWidth={2.5} />
            </button>
          )}

          {/* Header */}
          <div className="relative z-10 mb-3 text-center">
            <div className="mx-auto mb-1.5 flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff1f1] text-[#ed1c24] ring-1 ring-[#ed1c24]/20 shadow-sm">
              <Sparkles size={18} strokeWidth={2.2} />
            </div>

            <h2 className="font-poppins text-lg font-bold tracking-tight text-[#171717] sm:text-xl">
              Create Account
            </h2>

            <p className="mx-auto mt-0.5 max-w-[270px] font-poppins text-[11px] leading-tight text-gray-500">
              Sign up to order delicious meals and enjoy exclusive rewards.
            </p>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="relative z-10 mb-3 rounded-lg border border-red-200 bg-red-50 p-2 text-center font-poppins text-[11px] font-semibold text-[#ed1c24]">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleRegister} className="relative z-10 space-y-2.5">
            
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="mb-0.5 block font-poppins text-[9px] font-extrabold uppercase tracking-wider text-gray-700">
                Full Name <span className="text-[#ed1c24]">*</span>
              </label>

              <div className="relative">
                <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className="h-8.5 w-full rounded-lg border border-gray-200 bg-gray-50/50 pl-9 pr-3 font-poppins text-xs font-medium text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#ed1c24] focus:bg-white focus:ring-2 focus:ring-[#ed1c24]/10"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-0.5 block font-poppins text-[9px] font-extrabold uppercase tracking-wider text-gray-700">
                Email Address <span className="text-[#ed1c24]">*</span>
              </label>

              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="h-8.5 w-full rounded-lg border border-gray-200 bg-gray-50/50 pl-9 pr-3 font-poppins text-xs font-medium text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#ed1c24] focus:bg-white focus:ring-2 focus:ring-[#ed1c24]/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-0.5 flex items-center justify-between">
                <label htmlFor="password" className="font-poppins text-[9px] font-extrabold uppercase tracking-wider text-gray-700">
                  Password <span className="text-[#ed1c24]">*</span>
                </label>
                <span className="font-poppins text-[8px] font-medium text-gray-400">
                  Min. 6 characters
                </span>
              </div>

              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="h-8.5 w-full rounded-lg border border-gray-200 bg-gray-50/50 pl-9 pr-9 font-poppins text-xs font-medium text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#ed1c24] focus:bg-white focus:ring-2 focus:ring-[#ed1c24]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-[#ed1c24]"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Checkbox */}
            <div className="flex items-start gap-1.5 pt-0.5">
              <input
                id="agreeTerms"
                name="agreeTerms"
                type="checkbox"
                checked={formData.agreeTerms}
                onChange={handleChange}
                className="mt-0.5 h-3 w-3 shrink-0 cursor-pointer rounded border-gray-300 text-[#ed1c24] focus:ring-[#ed1c24]"
              />
              <label htmlFor="agreeTerms" className="cursor-pointer font-poppins text-[9px] leading-tight text-gray-500">
                I agree to the{" "}
                <a href="#terms" className="font-semibold text-[#ed1c24] hover:underline">
                  Terms & Conditions
                </a>{" "}
                and Privacy Policy.
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="group relative flex h-9 w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-[#ed1c24] font-poppins text-[11px] font-bold uppercase tracking-wider text-white shadow-md shadow-[#ed1c24]/20 transition-all duration-300 hover:bg-[#171717] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-75"
            >
              {loading ? (
                <Loader2 size={15} className="animate-spin text-white" />
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight size={14} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          {/* Footer Security Badge */}
          <div className="mt-2.5 flex items-center justify-center gap-1 border-t border-gray-100 pt-2">
            <ShieldCheck size={13} className="text-emerald-500" />
            <span className="font-poppins text-[8.5px] font-medium text-gray-400">
              Your information is end-to-end encrypted
            </span>
          </div>

          {/* Login Link */}
          <div className="mt-1.5 text-center font-poppins text-[11px] font-medium text-gray-500">
            Already have an account?{" "}
            <Link
              to="/login"
              onClick={handleClose}
              className="font-bold text-[#ed1c24] transition-colors hover:text-[#171717]"
            >
              Sign In
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Register;