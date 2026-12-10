
import { useEffect, useState } from "react";
import {
  FaRegHeart,
  FaHeart,
  FaStar,
  FaShoppingCart,
} from "react-icons/fa";
import { Link, useOutletContext } from "react-router-dom";
import {
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { addToWishlist } from "../../api/wishlist.api";
import { addToCart } from "../../api/cart.api";

export default function FeaturedProduct({ product }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  const {
    onUpdateCartCount,
    onUpdateWishlistCount,
  } = useOutletContext() || {};

  useEffect(() => {
    if (!notification) return;

    const timer = window.setTimeout(() => {
      setNotification(null);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [notification]);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
  };

  if (!product) return null;

  const oldPrice = Number(product.price) || 0;

  const currentPrice =
    Number(product.discountPrice) > 0 &&
    Number(product.discountPrice) < oldPrice
      ? Number(product.discountPrice)
      : oldPrice;

  const hasDiscount = currentPrice < oldPrice;

  const discount = hasDiscount
    ? Math.round(((oldPrice - currentPrice) / oldPrice) * 100)
    : 0;

  const image = product.images?.[0]?.url;

  const category =
    typeof product.category === "object"
      ? product.category?.name
      : product.category;

  const outOfStock = Number(product.stock ?? 0) <= 0;

  const rating = Math.min(
    5,
    Math.max(0, Number(product.averageRating) || 0)
  );

  const reviewsCount = Number(
    product.numReviews ?? product.reviews?.length ?? 0
  );

  const formatPrice = (price) =>
    Number(price).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  // Add to Wishlist
  const handleWishlist = async () => {
    if (wishlistLoading || isFavorite) return;

    try {
      setWishlistLoading(true);

      await addToWishlist(product._id);

      setIsFavorite(true);

      await onUpdateWishlistCount?.();

      showNotification("Product added to wishlist successfully.");
    } catch (error) {
      console.error("Wishlist error:", error);

      showNotification(
        error.response?.data?.message ||
          "Could not add product to wishlist.",
        "error"
      );
    } finally {
      setWishlistLoading(false);
    }
  };

  // Add to Cart
  const handleAddToCart = async () => {
    if (cartLoading || outOfStock) return;

    try {
      setCartLoading(true);

      await addToCart({
        productId: product._id,
        quantity: 1,
      });

      await onUpdateCartCount?.();

      showNotification("Product added to cart successfully.");
    } catch (error) {
      console.error("Cart error:", error);

      showNotification(
        error.response?.data?.message ||
          "Could not add product to cart.",
        "error"
      );
    } finally {
      setCartLoading(false);
    }
  };

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:shadow-lg dark:border-slate-800 dark:bg-[#14192D]">

      {/* Notification */}
      {notification && (
        <div
          role="status"
          className={`fixed right-5 top-24 z-[100] flex max-w-[calc(100vw-2.5rem)] items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white shadow-lg ${
            notification.type === "success"
              ? "bg-emerald-600"
              : "bg-rose-600"
          }`}
        >
          {notification.type === "success" ? (
            <CheckCircle className="h-5 w-5 shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0" />
          )}

          {notification.message}
        </div>
      )}

      {/* Image Section */}
      <div className="relative flex h-[260px] items-center justify-center overflow-hidden bg-slate-50 p-5 dark:bg-slate-800">
        <Link
          to={`/products/${product._id}`}
          className="absolute inset-0 z-0 flex items-center justify-center p-5"
        >
          {image ? (
            <img
              src={image}
              alt={product.name}
              className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
            />
          ) : (
            <span className="text-sm text-slate-400">
              No image available
            </span>
          )}
        </Link>

        {/* Dark Overlay */}
        {outOfStock && (
          <div className="pointer-events-none absolute inset-0 z-10 bg-black/40" />
        )}

        {/* Category */}
        {category && (
          <span className="absolute left-3 top-3 z-20 max-w-[50%] truncate rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-[#29204F] dark:text-indigo-200">
            {category}
          </span>
        )}

        {/* Discount */}
        {hasDiscount && (
          <span className="absolute right-12 top-3 z-20 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600 dark:bg-[#4A1729] dark:text-rose-200">
            -{discount}%
          </span>
        )}

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          disabled={wishlistLoading || isFavorite}
          className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110 disabled:opacity-70 dark:bg-[#161B2E]"
          aria-label="Add to wishlist"
        >
          {wishlistLoading ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
          ) : isFavorite ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart className="text-slate-500 dark:text-slate-300" />
          )}
        </button>

        {/* Out of Stock Label */}
        {outOfStock && (
          <span className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-rose-100 px-4 py-1.5 text-sm font-semibold text-red-600 dark:bg-[#7F1D1D] dark:text-rose-100">
            Out of Stock
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col bg-white p-4 dark:bg-[#14192D]">
        <Link
          to={`/products/${product._id}`}
          className="mb-2 line-clamp-1 font-semibold text-slate-800 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-300"
        >
          {product.name}
        </Link>

        {/* Rating */}
        <div className="mb-3 flex items-center gap-1">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                className={`text-sm ${
                  star <= Math.round(rating)
                    ? "text-amber-400"
                    : "text-slate-200 dark:text-slate-700"
                }`}
              />
            ))}
          </div>

          <span className="ml-1 text-xs text-slate-500 dark:text-slate-400">
            ({reviewsCount})
          </span>
        </div>

        {/* Price */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
            EGP {formatPrice(currentPrice)}
          </span>

          {hasDiscount && (
            <span className="text-sm text-slate-400 line-through">
              EGP {formatPrice(oldPrice)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          disabled={cartLoading || outOfStock}
          onClick={handleAddToCart}
          className={`mt-auto flex w-full items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold transition ${
            outOfStock
              ? "cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500"
              : "bg-indigo-600 text-white hover:bg-indigo-700"
          }`}
        >
          {cartLoading ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
          ) : (
            <FaShoppingCart />
          )}

          {outOfStock
            ? "Out of Stock"
            : cartLoading
              ? "Adding..."
              : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
