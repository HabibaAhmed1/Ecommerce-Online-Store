import { Link } from "react-router-dom";

const OrderSummary = ({
  subtotal,
  shipping,
  tax,
  discount,
  total,
}) => {
  const formatPrice = (value) =>
    `EGP ${Number(value || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <aside className="rounded-xl border border-[#e2e8f0] bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
      <h2 className="mb-5 text-lg font-semibold text-[#1e293b] dark:text-white">
        Order Summary
      </h2>

      <div className="space-y-4 text-sm">

        {/* Subtotal */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#52647c] dark:text-slate-400">
            Subtotal
          </span>

          <span className="text-[#52647c] dark:text-slate-300">
            {formatPrice(subtotal)}
          </span>
        </div>

        {/* Shipping */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#52647c] dark:text-slate-400">
            Shipping
          </span>

          <span className="font-medium text-green-600">
            {shipping === 0 ? "Free" : formatPrice(shipping)}
          </span>
        </div>

        {/* Tax */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#52647c] dark:text-slate-400">
            Tax (14%)
          </span>

          <span className="text-[#52647c] dark:text-slate-300">
            {formatPrice(tax)}
          </span>
        </div>

        {/* Discount */}
        {discount > 0 && (
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#52647c] dark:text-slate-400">
              Discount
            </span>

            <span className="font-medium text-green-600">
              -{formatPrice(discount)}
            </span>
          </div>
        )}

        <div className="border-t border-[#e2e8f0] dark:border-slate-700" />

        {/* Total */}
        <div className="flex items-center justify-between gap-3">
          <span className="font-semibold text-[#1e293b] dark:text-white">
            Total
          </span>

          <strong className="text-sm font-bold text-[#5145ed]">
            {formatPrice(total)}
          </strong>
        </div>
      </div>

      {/* Checkout Button */}
      <Link
        to="/checkout"
        className="mt-6 flex w-full items-center justify-center rounded-lg bg-[#5145ed] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#4338ca]"
      >
        Proceed to Checkout
      </Link>

      {/* Continue Shopping */}
      <Link
        to="/shop"
        className="mt-3 block text-center text-sm font-medium text-[#5145ed] hover:underline"
      >
        Continue Shopping
      </Link>
    </aside>
  );
};

export default OrderSummary;