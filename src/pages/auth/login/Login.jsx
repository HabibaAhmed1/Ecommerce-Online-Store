
import { useState } from "react";
import {
  Link,
  useNavigate,
  useLocation,
  Navigate,
} from "react-router-dom";

import { useAuth } from "../../../context/AuthContext";

import { FaBolt } from "react-icons/fa";
import { FiMail, FiLock } from "react-icons/fi";

function Login() {
  const {
    login,
    isAuthenticated,
    loading: authLoading,
  } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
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

    if (!formData.email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      await login(formData.email, formData.password);

      const redirectTo =
        location.state?.from?.pathname || "/";

      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <section className="flex items-center justify-center bg-[#f7f9fc] py-12 dark:bg-[#0f1425]">
        <p className="text-sm text-gray-500 dark:text-slate-400">
          Loading...
        </p>
      </section>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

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
            Welcome back
          </h2>

          <p className="text-[11px] text-gray-500 dark:text-slate-400">
            Sign in to your account
          </p>

        </div>

        {/* Login Card */}
        <div className="rounded-xl border border-[#e5eaf2] bg-white p-4 shadow-sm transition-colors duration-200 dark:border-slate-700 dark:bg-[#14192d] sm:p-5">

          <form onSubmit={handleSubmit} className="space-y-3">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-xs font-medium text-[#64748b] dark:text-slate-300"
              >
                Email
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
                  className="w-full rounded-lg border border-[#e2e8f0] bg-white py-2 pl-9 pr-3 text-xs text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#5145e8] focus:ring-2 focus:ring-[#5145e8]/10 dark:border-slate-600 dark:bg-[#0f1425] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#8177ff] dark:focus:ring-[#8177ff]/10"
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
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-[#e2e8f0] bg-white py-2 pl-9 pr-3 text-xs text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#5145e8] focus:ring-2 focus:ring-[#5145e8]/10 dark:border-slate-600 dark:bg-[#0f1425] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#8177ff] dark:focus:ring-[#8177ff]/10"
                  required
                />
              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-[11px] font-medium text-[#5145e8] transition hover:text-[#4035c9] hover:underline dark:text-[#a49bff] dark:hover:text-[#c0baff]"
              >
                Forgot password?
              </Link>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-lg bg-red-50 p-2.5 text-xs text-red-600 dark:border dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-400">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#5145e8] py-2 text-xs font-semibold text-white transition duration-200 hover:bg-[#4338ca] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#635bdb] dark:hover:bg-[#5145c5]"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>

          {/* Register */}
          <p className="mt-3 text-center text-[11px] text-gray-500 dark:text-slate-400">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#5145e8] hover:underline dark:text-[#a49bff]"
            >
              Sign up
            </Link>
          </p>

        </div>
      </div>

    </section>
  );
}

export default Login;
