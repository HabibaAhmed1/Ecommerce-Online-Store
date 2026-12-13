
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { verifyRegisterOTP } from "../../../api/auth.api";

import { FaBolt } from "react-icons/fa";
import { FiMail, FiShield } from "react-icons/fi";

export default function VerifyOTP() {
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const pendingRegistration = JSON.parse(
    sessionStorage.getItem("pendingRegistration") || "null"
  );

  const email = pendingRegistration?.email;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email) {
      setError("Registration session expired. Please register again.");
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter a valid 6-digit verification code.");
      return;
    }

    try {
      setLoading(true);

      await verifyRegisterOTP({
        email,
        otp,
      });

      sessionStorage.removeItem("pendingRegistration");

      setSuccess("Your account has been created successfully!");

      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 1200);
    } catch (err) {
      console.error(
        "OTP verification error:",
        err.response?.data || err
      );

      setError(
        err.response?.data?.message ||
        "Invalid or expired OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!email) {
    return (
      <section className="bg-[#f7f9fc] px-4 py-10 dark:bg-[#0f1425]">
        <div className="mx-auto max-w-sm rounded-xl border border-[#e5eaf2] bg-white p-6 text-center shadow-sm dark:border-slate-700 dark:bg-[#14192d]">
          <h2 className="mb-2 text-sm font-semibold text-gray-900 dark:text-white">
            Registration session not found
          </h2>

          <p className="mb-4 text-xs text-gray-500 dark:text-slate-400">
            Please register again to receive your verification code.
          </p>

          <Link
            to="/register"
            className="inline-block rounded-lg bg-[#5145e8] px-5 py-2 text-xs font-semibold text-white hover:bg-[#4338ca]"
          >
            Go to Register
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#f7f9fc] px-4 py-6 transition-colors duration-200 dark:bg-[#0f1425] sm:py-8">
      <div className="mx-auto w-full max-w-sm">

        <div className="mb-4 text-center">
          <h1 className="mb-1.5 flex items-center justify-center gap-1.5 text-base font-bold text-[#5145e8]">
            <FaBolt className="text-base" />
            Koda Store
          </h1>

          <h2 className="mb-1 text-sm font-semibold text-gray-900 dark:text-white">
            Verify Your Email
          </h2>

          <p className="text-[11px] text-gray-500 dark:text-slate-400">
            Enter the 6-digit code sent to your email
          </p>
        </div>

        <div className="rounded-xl border border-[#e5eaf2] bg-white p-4 shadow-sm transition-colors duration-200 dark:border-slate-700 dark:bg-[#14192d] sm:p-5">

          <div className="mb-4 rounded-lg bg-[#f7f9fc] p-3 text-center dark:bg-[#0f1425]">
            <FiMail className="mx-auto mb-2 text-lg text-[#5145e8] dark:text-[#a49bff]" />

            <p className="text-xs font-medium text-gray-700 dark:text-slate-200">
              Verification code sent to
            </p>

            <p className="mt-1 break-all text-xs text-[#5145e8] dark:text-[#a49bff]">
              {email}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">

            <div>
              <label
                htmlFor="otp"
                className="mb-1 block text-xs font-medium text-[#64748b] dark:text-slate-300"
              >
                Verification Code
              </label>

              <div className="relative">
                <FiShield className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#94a3b8] dark:text-slate-500" />

                <input
                  id="otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="Enter 6-digit code"
                  className="h-10 w-full rounded-lg border border-[#e2e8f0] bg-white pl-9 pr-3 text-center text-sm tracking-[0.35em] text-gray-800 outline-none transition placeholder:text-gray-400 placeholder:tracking-normal focus:border-[#5145e8] focus:ring-2 focus:ring-[#5145e8]/10 dark:border-slate-600 dark:bg-[#0f1425] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#8177ff]"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-2.5 text-xs text-red-600 dark:border dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-400">
                {error}
              </p>
            )}

            {success && (
              <p className="rounded-lg bg-green-50 p-2.5 text-xs text-green-700 dark:bg-green-950/30 dark:text-green-400">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="h-9 w-full rounded-lg bg-[#5145e8] text-xs font-semibold text-white transition hover:bg-[#4338ca] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#635bdb] dark:hover:bg-[#5145c5]"
            >
              {loading ? "Verifying..." : "Verify & Create Account"}
            </button>

          </form>

          <p className="mt-3 text-center text-[11px] text-gray-500 dark:text-slate-400">
            Wrong email?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#5145e8] hover:underline dark:text-[#a49bff]"
            >
              Register again
            </Link>
          </p>

        </div>
      </div>
    </section>
  );
}
