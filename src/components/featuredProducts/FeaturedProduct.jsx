
import { useState } from "react";
import {
  FaRegHeart,
  FaHeart,
  FaStar,
  FaShoppingCart,
} from "react-icons/fa";
import { Link } from "react-router-dom";

import { addToWishlist } from "../../api/wishlist.api";
import { addToCart } from "../../api/cart.api";

export default function FeaturedProduct({ product }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);

  if (!product) return null;

  // Price
  const oldPrice = Number(product.price) || 0;

  const currentPrice =
    Number(product.discountPrice) > 0 &&
    Number(product.discountPrice) < oldPrice
      ? Number(product.discountPrice)
      : oldPrice;

  // Discount
  const hasDiscount = currentPrice < oldPrice;

  const discount = hasDiscount
    ? Math.round(
        ((oldPrice - currentPrice) / oldPrice) * 100
      )
    : 0;

  // Image
  const image = product.images?.[0]?.url;

  // Category
  const category =
    typeof product.category === "object"
      ? product.category?.name
      : product.category;

  // Stock - API field is stock
  const outOfStock = Number(product.stock ?? 0) <= 0;

  // Rating
  const rating = Math.min(
    5,
    Math.max(0, Number(product.averageRating) || 0)
  );

  const reviewsCount = Number(
    product.numReviews ?? product.reviews?.length ?? 0
  );

  // Format price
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
    } catch (error) {
      console.error("Wishlist error:", error);

      alert(
        error.response?.data?.message ||
        "Could not add product to wishlist."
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

      alert("Product added to cart successfully.");
    } catch (error) {
      console.error("Cart error:", error);

      alert(
        error.response?.data?.message ||
        "Could not add product to cart."
      );
    } finally {
      setCartLoading(false);
    }
  };

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:shadow-lg">

      {/* Image Section */}
      <div className="relative flex h-[260px] items-center justify-center overflow-hidden bg-slate-50 p-5">

        {/* Product Image */}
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

        {/* Dark Overlay - Image Only */}
        {outOfStock && (
          <div className="pointer-events-none absolute inset-0 z-10 bg-black/40" />
        )}

        {/* Category */}
        {category && (
          <span className="absolute left-3 top-3 z-20 max-w-[50%] truncate rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
            {category}
          </span>
        )}

        {/* Discount */}
        {hasDiscount && (
          <span className="absolute right-12 top-3 z-20 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
            -{discount}%
          </span>
        )}

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          disabled={wishlistLoading || isFavorite}
          className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110 disabled:opacity-70"
          aria-label="Add to wishlist"
        >
          {wishlistLoading ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
          ) : isFavorite ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart className="text-slate-500" />
          )}
        </button>

        {/* Out of Stock Label */}
        {outOfStock && (
          <span className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-red-600">
            Out of Stock
          </span>
        )}
      </div>

      {/* Product Details - Not Dimmed */}
      <div className="flex flex-1 flex-col bg-white p-4">

        {/* Product Name */}
        <Link
          to={`/products/${product._id}`}
          className="mb-2 line-clamp-1 font-semibold text-slate-800 hover:text-indigo-600"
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
                    : "text-slate-200"
                }`}
              />
            ))}
          </div>

          <span className="ml-1 text-xs text-slate-500">
            ({reviewsCount})
          </span>
        </div>

        {/* Price */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-lg font-bold text-indigo-600">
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
              ? "cursor-not-allowed bg-slate-100 text-slate-400"
              : "bg-indigo-600 text-white hover:bg-indigo-700"
          }`}
        >
          <FaShoppingCart />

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
