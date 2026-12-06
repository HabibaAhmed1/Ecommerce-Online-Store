import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const EmptyWishlist = () => {
  return (
    <div className="flex min-h-[380px] flex-col items-center justify-center rounded-xl px-6 py-16 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-slate-200/70 text-slate-400 dark:bg-slate-800/80 dark:text-slate-400">
        <Heart className="h-6 w-6 stroke-[1.75]" />
      </div>

      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
        Your wishlist is empty
      </h2>

      <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Save items you love to your wishlist. They&apos;ll be waiting for you
        here.
      </p>

      <Link
        to="/shop"
        className="mt-6 inline-flex items-center justify-center rounded-md bg-[#5238E8] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#462CD9]"
      >
        Browse Products
      </Link>
    </div>
  );
};

export default EmptyWishlist;