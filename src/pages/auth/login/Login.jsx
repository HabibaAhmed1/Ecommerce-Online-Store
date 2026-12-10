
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
  const { login, isAuthenticated } = useAuth();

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

      const redirectTo = location.state?.from?.pathname || "/";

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

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className="min-h-[550px] bg-[#f7f9fc] px-4 py-14 sm:py-16">

      <div className="mx-auto w-full max-w-md">

        {/* Heading */}
        <div className="mb-8 text-center">

          <h1 className="mb-2 flex items-center justify-center gap-2 text-2xl font-bold text-[#5145e8] sm:text-[26px]">
            <FaBolt className="text-2xl" />
            Koda Store
          </h1>

          <h2 className="mb-1 text-xl font-semibold text-gray-900">
            Welcome back
          </h2>

          <p className="text-sm text-gray-500">
            Sign in to your account
          </p>

        </div>

        {/* Login Card */}
        <div className="rounded-xl border border-[#e5eaf2] bg-white p-6 shadow-sm sm:p-7">

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#64748b]"
              >
                Email
              </label>

              <div className="relative">

                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#94a3b8]" />

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-[#e2e8f0] bg-white py-3 pl-11 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#5145e8] focus:ring-2 focus:ring-[#5145e8]/10"
                  required
                />

              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#64748b]"
              >
                Password
              </label>

              <div className="relative">

                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#94a3b8]" />

                <input
                  id="password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-[#e2e8f0] bg-white py-3 pl-11 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#5145e8] focus:ring-2 focus:ring-[#5145e8]/10"
                  required
                />

              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-sm font-medium text-[#5145e8] transition hover:text-[#4035c9] hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#5145e8] py-3 text-base font-semibold text-white transition duration-200 hover:bg-[#4338ca] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>

          {/* Register */}
          <p className="mt-5 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#5145e8] hover:underline"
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
