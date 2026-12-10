
import { PackageSearch } from "lucide-react";
import { Link } from "react-router-dom";

export default function EmptyOrders() {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-16 text-center dark:border-slate-800 dark:bg-[#14192D]">
      <PackageSearch className="mb-4 h-14 w-14 text-slate-300" />

      <h2 className="text-lg font-bold text-slate-800 dark:text-white">
        No orders yet
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        You haven't placed any orders yet.
      </p>

      <Link
        to="/shop"
        className="mt-5 rounded-lg bg-[#5238E8] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#462CD9]"
      >
        Start Shopping
      </Link>
    </div>
  );
}
