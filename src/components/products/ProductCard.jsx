
import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  Loader2,
  Star,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { addToWishlist } from "../../api/wishlist.api";
import { addToCart } from "../../api/cart.api";

const ProductCard = ({ product, onWishlistChange }) => {
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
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

  const productId = product?._id;

  const name = product?.name || "Product";
  const image = product?.images?.[0]?.url;
  const category = product?.category || "electronics";

  const originalPrice = Number(product?.price || 0);

  const discountedPrice = Number(
    product?.discountPrice || originalPrice
  );

  const hasDiscount =
    discountedPrice > 0 &&
    discountedPrice < originalPrice;

  const currentPrice = hasDiscount
    ? discountedPrice
    : originalPrice;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((originalPrice - discountedPrice) / originalPrice) * 100
      )
    : 0;

  const isOutOfStock = Number(product?.stock || 0) <= 0;

  const rating = Number(product?.averageRating || 0);

  const reviewsCount = Number(
    product?.numReviews ?? product?.reviews?.length ?? 0
  );

  const formatPrice = (value) => {
    return `EGP ${Number(value).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // Add to Wishlist
  const handleWishlist = async () => {
    if (!productId || wishlistLoading || isFavorite) return;

    try {
      setWishlistLoading(true);

      await addToWishlist(productId);

      setIsFavorite(true);

      await onUpdateWishlistCount?.();
      onWishlistChange?.();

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
    if (!productId || cartLoading || isOutOfStock) return;

    try {
      setCartLoading(true);

      await addToCart({
        productId,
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
    <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-[#14192D]">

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

      {/* Product Image */}
      <div className="relative h-[275px] overflow-hidden bg-slate-50 dark:bg-slate-800">
        {image ? (
          <img
            src={image}
            alt={name}
            className={`h-full w-full object-contain p-5 transition duration-300 group-hover:scale-105 ${
              isOutOfStock ? "opacity-60" : ""
            }`}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            No Image
          </div>
        )}

        {/* Category */}
        <span className="absolute left-3 top-3 max-w-[55%] truncate rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-[#29204F] dark:text-indigo-200">
          {category}
        </span>

        {/* Discount */}
        {hasDiscount && (
          <span className="absolute right-14 top-3 rounded-full bg-rose-100 px-3 py-1 text-xs font-medium text-rose-600 dark:bg-[#4A1729] dark:text-rose-200">
            -{discountPercentage}%
          </span>
        )}

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          disabled={wishlistLoading || isFavorite}
          aria-label="Add to wishlist"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110 disabled:opacity-80 dark:bg-[#161B2E]"
        >
          {wishlistLoading ? (
            <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
          ) : (
            <Heart
              className={`h-5 w-5 ${
                isFavorite
                  ? "fill-rose-500 text-rose-500"
                  : "text-slate-500"
              }`}
            />
          )}
        </button>

        {/* Out of Stock */}
        {isOutOfStock && (
          <>
            <div className="absolute inset-0 bg-black/40" />

            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-rose-100 px-3 py-1 text-xs font-medium text-red-600 dark:bg-[#7F1D1D] dark:text-rose-100">
              Out of Stock
            </span>
          </>
        )}
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-4">
        <Link
          to={`/products/${productId}`}
          className="line-clamp-1 text-sm font-semibold text-slate-900 transition hover:text-[#5238E8] dark:text-white"
        >
          {name}
        </Link>

        {/* Rating Stars */}
        <div className="mt-2 flex items-center gap-1">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`h-4 w-4 ${
                  index < Math.round(rating)
                    ? "fill-amber-400 text-amber-400"
                    : "fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700"
                }`}
              />
            ))}
          </div>

          <span className="ml-1 text-xs text-slate-400">
            ({reviewsCount})
          </span>
        </div>

        {/* Prices */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-lg font-bold text-[#5238E8]">
            {formatPrice(currentPrice)}
          </span>

          {hasDiscount && (
            <span className="text-sm text-slate-400 line-through">
              {formatPrice(originalPrice)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={cartLoading || isOutOfStock}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
            isOutOfStock
              ? "cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500"
              : "bg-[#5238E8] text-white hover:bg-[#462CD9]"
          } disabled:opacity-70`}
        >
          {cartLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ShoppingCart className="h-4 w-4" />
          )}

          {cartLoading
            ? "Adding..."
            : isOutOfStock
              ? "Out of Stock"
              : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
