
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { sendRegisterOTP } from "../../../api/auth.api";

import { FaBolt } from "react-icons/fa";
import { FiUser, FiMail, FiPhone, FiLock } from "react-icons/fi";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.username.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.password
    ) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      await sendRegisterOTP(formData);

      sessionStorage.setItem(
        "pendingRegistration",
        JSON.stringify(formData)
      );

      navigate("/verify-otp");
    } catch (err) {
      console.error(
        "Registration error:",
        err.response?.data || err
      );

      setError(
        err.response?.data?.message ||
        "Unable to send verification code. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-[#f7f9fc] px-4 py-6 transition-colors duration-200 dark:bg-[#0f1425] sm:py-8">

      <div className="mx-auto w-full max-w-sm">

        {/* Heading */}
        <div className="mb-4 text-center">

          <h1 className="mb-1.5 flex items-center justify-center gap-1.5 text-base font-bold text-[#5145e8]">
            <FaBolt className="text-base" />
            Koda Store
          </h1>

          <h2 className="mb-1 text-sm font-semibold text-gray-900 dark:text-white">
            Create an account
          </h2>

          <p className="text-[11px] text-gray-500 dark:text-slate-400">
            Join us and start shopping
          </p>

        </div>

        {/* Register Card */}
        <div className="rounded-xl border border-[#e5eaf2] bg-white p-4 shadow-sm transition-colors duration-200 dark:border-slate-700 dark:bg-[#14192d] sm:p-5">

          <form onSubmit={handleSubmit} className="space-y-3">

            {/* Username */}
            <div>
              <label
                htmlFor="username"
                className="mb-1 block text-xs font-medium text-[#64748b] dark:text-slate-300"
              >
                Username
              </label>

              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#94a3b8] dark:text-slate-500" />

                <input
                  id="username"
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  className="h-9 w-full rounded-lg border border-[#e2e8f0] bg-white pl-9 pr-3 text-xs text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#5145e8] focus:ring-2 focus:ring-[#5145e8]/10 dark:border-slate-600 dark:bg-[#0f1425] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#8177ff]"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-xs font-medium text-[#64748b] dark:text-slate-300"
              >
                Email Address
              </label>

              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#94a3b8] dark:text-slate-500" />

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="h-9 w-full rounded-lg border border-[#e2e8f0] bg-white pl-9 pr-3 text-xs text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#5145e8] focus:ring-2 focus:ring-[#5145e8]/10 dark:border-slate-600 dark:bg-[#0f1425] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#8177ff]"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="mb-1 block text-xs font-medium text-[#64748b] dark:text-slate-300"
              >
                Phone Number
              </label>

              <div className="relative">
                <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#94a3b8] dark:text-slate-500" />

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="h-9 w-full rounded-lg border border-[#e2e8f0] bg-white pl-9 pr-3 text-xs text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#5145e8] focus:ring-2 focus:ring-[#5145e8]/10 dark:border-slate-600 dark:bg-[#0f1425] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#8177ff]"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-1 block text-xs font-medium text-[#64748b] dark:text-slate-300"
              >
                Password
              </label>

              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#94a3b8] dark:text-slate-500" />

                <input
                  id="password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className="h-9 w-full rounded-lg border border-[#e2e8f0] bg-white pl-9 pr-3 text-xs text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#5145e8] focus:ring-2 focus:ring-[#5145e8]/10 dark:border-slate-600 dark:bg-[#0f1425] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#8177ff]"
                  required
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <p className="rounded-lg bg-red-50 p-2.5 text-xs text-red-600 dark:border dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-400">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="h-9 w-full rounded-lg bg-[#5145e8] text-xs font-semibold text-white transition hover:bg-[#4338ca] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#635bdb] dark:hover:bg-[#5145c5]"
            >
              {loading ? "Sending OTP..." : "Create Account"}
            </button>

          </form>

          {/* Login */}
          <p className="mt-3 text-center text-[11px] text-gray-500 dark:text-slate-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#5145e8] hover:underline dark:text-[#a49bff]"
            >
              Sign in
            </Link>
          </p>

        </div>
      </div>

    </section>
  );
}
