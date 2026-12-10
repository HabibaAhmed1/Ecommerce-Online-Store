import { useState } from "react";
import { Tag, Loader2 } from "lucide-react";

const CouponForm = ({ onApply, loading, message }) => {
  const [code, setCode] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!code.trim()) return;

    onApply(code.trim());
  };

  return (
    <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#1e293b] dark:text-white">
        <Tag className="h-4 w-4 text-[#52647c]" />
        Coupon Code
      </h3>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-2 sm:flex-row"
      >
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter coupon code"
          className="h-[38px] min-w-0 flex-1 rounded-lg border border-[#e2e8f0] bg-white px-4 text-sm text-[#1e293b] outline-none placeholder:text-[#94a3b8] focus:border-[#5145ed] dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />

        <button
          type="submit"
          disabled={!code.trim() || loading}
          className="inline-flex h-[38px] items-center justify-center gap-2 rounded-lg border border-[#6554ff] px-5 text-sm font-medium text-[#5145ed] transition hover:bg-[#5145ed] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          Apply
        </button>
      </form>

      {message && (
        <p
          className={`mt-3 text-xs ${
            message.type === "success"
              ? "text-green-600"
              : "text-rose-500"
          }`}
        >
          {message.text}
        </p>
      )}
    </section>
  );
};

export default CouponForm;