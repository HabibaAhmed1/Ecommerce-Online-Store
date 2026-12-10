import { useState } from "react";
import { Minus, Plus, Trash2, Loader2 } from "lucide-react";

const CartItem = ({
  item,
  loading,
  onIncrease,
  onDecrease,
  onRemove,
  formatPrice,
}) => {
  const [imageError, setImageError] = useState(false);

  const name = item.name || "Product";
  const image = item.image;
  const price = Number(item.price || 0);
  const quantity = Number(item.quantity || 1);

  return (
    <div className="flex min-h-[137px] items-center gap-4 border-b border-[#e2e8f0] py-4 last:border-b-0 dark:border-slate-700">

      {/* Product Image */}
      {image && !imageError ? (
        <img
          src={image}
          alt={name}
          onError={() => setImageError(true)}
          className="h-20 w-20 shrink-0 rounded-lg object-cover"
        />
      ) : (
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs text-slate-400 dark:bg-slate-800">
          No Image
        </div>
      )}

      {/* Product Details */}
      <div className="flex min-w-0 flex-1 flex-col self-stretch">

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-medium text-[#1e293b] dark:text-white">
              {name}
            </h3>

            <p className="mt-1 text-sm font-semibold text-[#5145ed]">
              {formatPrice(price)}
            </p>
          </div>

          <button
            type="button"
            onClick={onRemove}
            disabled={loading}
            title="Remove item"
            className="shrink-0 p-1 text-[#94a3b8] transition hover:text-rose-500 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Quantity and Total */}
        <div className="mt-auto flex items-center justify-between gap-3">

          <div className="flex items-center gap-3">

            {/* Decrease */}
            <button
              type="button"
              onClick={onDecrease}
              disabled={loading || quantity <= 1}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[#e2e8f0] text-[#64748b] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800"
              aria-label="Decrease quantity"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>

            <span className="min-w-3 text-center text-sm text-[#52647c] dark:text-slate-300">
              {quantity}
            </span>

            {/* Increase */}
            <button
              type="button"
              onClick={onIncrease}
              disabled={loading}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[#e2e8f0] text-[#64748b] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800"
              aria-label="Increase quantity"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <strong className="whitespace-nowrap text-sm font-semibold text-[#1e293b] dark:text-white">
            {formatPrice(price * quantity)}
          </strong>
        </div>
      </div>
    </div>
  );
};

export default CartItem;