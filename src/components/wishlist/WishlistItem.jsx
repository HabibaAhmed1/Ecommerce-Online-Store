import { Loader2, ShoppingCart, Trash2 } from "lucide-react";

const WishlistItem = ({
  item,
  onAddToCart,
  onRemove,
  actionLoadingId,
  clearing,
  formatEgp,
}) => {
  // Support both wishlist item objects and direct product objects.
  const product = item.product || item;
  const productId = product._id || product.id;

  const imageUrl =
    product.image ||
    product.images?.[0]?.url ||
    (typeof product.images?.[0] === "string"
      ? product.images[0]
      : "");

  const hasDiscount =
    Number(product.discountPrice) > 0 &&
    Number(product.discountPrice) < Number(product.price);

  const displayPrice = hasDiscount
    ? product.discountPrice
    : product.price;

  const originalPrice = hasDiscount ? product.price : null;

  const isBusy = actionLoadingId === productId || clearing;
  const isProcessing = actionLoadingId === productId;

  const productName = product.name || product.title || "Product";

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm transition hover:border-slate-300 dark:border-slate-800/90 dark:bg-[#13182B] dark:hover:border-slate-700">
      {/* Product Image */}
      <div className="h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={productName}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-400">
            <ShoppingCart className="h-10 w-10" />
          </div>
        )}
      </div>

      {/* Product Details & Actions */}
      <div className="p-4">
        <h2 className="truncate text-sm font-semibold text-slate-900 dark:text-white">
          {productName}
        </h2>

        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-xs font-bold text-[#6366F1] dark:text-[#818CF8]">
            {formatEgp(displayPrice)}
          </span>

          {originalPrice !== null && (
            <span className="text-[11px] text-slate-400 line-through dark:text-slate-500">
              {formatEgp(originalPrice)}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => onAddToCart(productId)}
            disabled={isBusy}
            className="flex h-9 flex-1 items-center justify-center gap-2 rounded-md bg-[#5238E8] px-4 text-xs font-semibold text-white transition hover:bg-[#462CD9] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isProcessing ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <ShoppingCart className="h-3.5 w-3.5" />
            )}

            <span>Add to Cart</span>
          </button>

          <button
            type="button"
            onClick={() => onRemove(productId)}
            disabled={isBusy}
            aria-label={`Remove ${productName} from wishlist`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-rose-500 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700/80 dark:bg-[#1A2038] dark:text-rose-400 dark:hover:bg-rose-950/40"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
};

export default WishlistItem;
