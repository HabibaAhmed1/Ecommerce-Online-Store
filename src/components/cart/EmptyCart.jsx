import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

const EmptyCart = () => {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-[#f7f9fc] px-4 dark:bg-[#0f172a]">
      <div className="text-center">
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#eeecff] dark:bg-slate-800">
          <ShoppingCart className="h-9 w-9 text-[#5145ed]" />
        </div>

        <h1 className="text-2xl font-bold text-[#1e293b] dark:text-white">
          Your Cart Is Empty
        </h1>

        <p className="mt-2 text-sm text-[#71849e]">
          Looks like you haven't added anything to your cart yet.
        </p>

        <Link
          to="/shop"
          className="mt-6 inline-flex rounded-lg bg-[#5145ed] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4338ca]"
        >
          Start Shopping
        </Link>
      </div>
    </main>
  );
};

export default EmptyCart;