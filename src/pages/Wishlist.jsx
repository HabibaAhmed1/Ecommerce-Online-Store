
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  Trash2,
  Loader2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import {
  getWishlist,
  removeFromWishlist,
  clearWishlist,
} from "../api/wishlist.api";
import { addToCart } from "../api/cart.api";

const Wishlist = () => {
  const { onUpdateWishlistCount } = useOutletContext();

  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [clearing, setClearing] = useState(false);
  const [notification, setNotification] = useState(null);

  const notificationTimer = useRef(null);

  // Keep the Navbar wishlist count synchronized with the current list.
  useEffect(() => {
    onUpdateWishlistCount?.(wishlist.length);
  }, [wishlist, onUpdateWishlistCount]);

  // Clear the previous notification timer before displaying a new one.
  const showNotification = (message, type = "success") => {
    if (notificationTimer.current) {
      clearTimeout(notificationTimer.current);
    }

    setNotification({ message, type });

    notificationTimer.current = setTimeout(() => {
      setNotification(null);
      notificationTimer.current = null;
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (notificationTimer.current) {
        clearTimeout(notificationTimer.current);
      }
    };
  }, []);

  const fetchWishlist = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getWishlist();
      const raw = response?.data ?? response;

      const products = Array.isArray(raw)
        ? raw
        : raw?.wishlist?.products ||
          raw?.wishlist ||
          raw?.data?.wishlist?.products ||
          raw?.data?.wishlist ||
          raw?.products ||
          [];

      setWishlist(products);
    } catch (err) {
      console.error("Failed to fetch wishlist:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load your wishlist. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const handleRemove = async (productId) => {
    try {
      setActionLoadingId(productId);

      await removeFromWishlist(productId);

      setWishlist((prev) =>
        prev.filter((item) => {
          const product = item.product || item;
          return (product._id || product.id) !== productId;
        })
      );

      showNotification("Product removed from wishlist.");
    } catch (err) {
      console.error("Failed to remove product:", err);

      showNotification(
        err.response?.data?.message || "Failed to remove product.",
        "error"
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      setActionLoadingId(productId);

      await addToCart({
        productId,
        quantity: 1,
      });

      await removeFromWishlist(productId);

      setWishlist((prev) =>
        prev.filter((item) => {
          const product = item.product || item;
          return (product._id || product.id) !== productId;
        })
      );

      showNotification("Product moved to cart successfully.");
    } catch (err) {
      console.error("Failed to add product to cart:", err);

      showNotification(
        err.response?.data?.message ||
          "Could not add product to cart. Please try again.",
        "error"
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleClearWishlist = async () => {
    if (wishlist.length === 0) return;

    try {
      setClearing(true);

      await clearWishlist();

      setWishlist([]);
      showNotification("Wishlist cleared successfully.");
    } catch (err) {
      console.error("Failed to clear wishlist:", err);

      showNotification(
        err.response?.data?.message || "Failed to clear wishlist.",
        "error"
      );
    } finally {
      setClearing(false);
    }
  };

  const formatEgp = (amount) => {
    const num = Number(amount);

    if (Number.isNaN(num)) return "";

    const formatted = Number.isInteger(num)
      ? num.toLocaleString("en-US")
      : num.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });

    return `EGP ${formatted}`;
  };

  return (
    <section className="w-full py-6 text-slate-900 dark:text-slate-100">
      {/* Notification */}
      {notification && (
        <div
          className={`fixed right-5 top-20 z-50 rounded-lg px-4 py-3 text-sm font-medium shadow-lg ${
            notification.type === "success"
              ? "bg-emerald-600 text-white"
              : "bg-rose-600 text-white"
          }`}
          role="status"
        >
          {notification.message}
        </div>
      )}

      {/* Page Title */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          My Wishlist
        </h1>

        {wishlist.length > 0 && (
          <button
            type="button"
            onClick={handleClearWishlist}
            disabled={clearing || actionLoadingId !== null}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-rose-500 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-[#161B2E] dark:text-rose-400 dark:hover:bg-rose-950/40"
          >
            {clearing ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Trash2 className="h-3.5 w-3.5" />
            )}
            <span>Clear All</span>
          </button>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="animate-pulse overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#14192D]"
            >
              <div className="h-52 w-full bg-slate-200 dark:bg-slate-800" />

              <div className="space-y-3 p-4">
                <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />

                <div className="mt-4 flex gap-3">
                  <div className="h-9 flex-1 rounded-md bg-slate-200 dark:bg-slate-800" />
                  <div className="h-9 w-9 rounded-md bg-slate-200 dark:bg-slate-800" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {!loading && error && wishlist.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-16 text-center dark:border-slate-800 dark:bg-[#14192D]">
          <AlertCircle className="mb-3 h-10 w-10 text-rose-500" />

          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Unable to load wishlist
          </h2>

          <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
            {error}
          </p>

          <button
            type="button"
            onClick={fetchWishlist}
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#5238E8] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#462CD9]"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && wishlist.length === 0 && (
        <div className="flex min-h-[380px] flex-col items-center justify-center rounded-xl px-6 py-16 text-center">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-slate-200/70 text-slate-400 dark:bg-slate-800/80 dark:text-slate-400">
            <Heart className="h-6 w-6 stroke-[1.75]" />
          </div>

          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Your wishlist is empty
          </h2>

          <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Save items you love to your wishlist. They&apos;ll be waiting for
            you here.
          </p>

          <Link
            to="/shop"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-[#5238E8] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#462CD9]"
          >
            Browse Products
          </Link>
        </div>
      )}

      {/* Populated Wishlist Grid */}
      {!loading && wishlist.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {wishlist.map((item) => {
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

            return (
              <article
                key={productId}
                className="overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm transition hover:border-slate-300 dark:border-slate-800/90 dark:bg-[#13182B] dark:hover:border-slate-700"
              >
                {/* Product Image */}
                <div className="h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={product.name || product.title || "Product"}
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
                    {product.name || product.title || "Product"}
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
                      onClick={() => handleAddToCart(productId)}
                      disabled={isBusy}
                      className="flex h-9 flex-1 items-center justify-center gap-2 rounded-md bg-[#5238E8] px-4 text-xs font-semibold text-white transition hover:bg-[#462CD9] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {actionLoadingId === productId ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <ShoppingCart className="h-3.5 w-3.5" />
                      )}

                      <span>Add to Cart</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRemove(productId)}
                      disabled={isBusy}
                      aria-label={`Remove ${product.name || "product"} from wishlist`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-rose-500 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700/80 dark:bg-[#1A2038] dark:text-rose-400 dark:hover:bg-rose-950/40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Wishlist;
