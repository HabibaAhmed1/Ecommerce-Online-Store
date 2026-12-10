
import { useState } from "react";
import {
  FaRegHeart,
  FaHeart,
  FaStar,
  FaShoppingCart,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function FeaturedProduct({ product }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!product) return null;

  const oldPrice = Number(product.price) || 0;
  const currentPrice = Number(
    product.discountPrice ?? product.price
  ) || 0;

  const discount =
    oldPrice > currentPrice
      ? Math.round(((oldPrice - currentPrice) / oldPrice) * 100)
      : 0;

  const image = product.images?.[0]?.url;

  const category =
    typeof product.category === "object"
      ? product.category?.name
      : product.category;

  const outOfStock = Number(product.countInStock) <= 0;

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:shadow-lg">

      {/* Image */}
      <div className="relative flex h-[260px] items-center justify-center overflow-hidden bg-slate-50 p-5">

        {category && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
            {category}
          </span>
        )}

        {discount > 0 && (
          <span className="absolute right-12 top-3 z-10 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
            -{discount}%
          </span>
        )}

        <button
          type="button"
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm"
          aria-label="Toggle wishlist"
        >
          {isFavorite ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart className="text-slate-500" />
          )}
        </button>

        <Link
          to={`/product/${product._id}`}
          className="flex h-full w-full items-center justify-center"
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

        {outOfStock && (
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
            Out of Stock
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-4">

        <Link
          to={`/product/${product._id}`}
          className="mb-2 line-clamp-1 font-semibold text-slate-800 hover:text-indigo-600"
        >
          {product.name}
        </Link>

        {/* Rating */}
        <div className="mb-3 flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <FaStar
              key={star}
              className="text-sm text-amber-400"
            />
          ))}

          <span className="ml-1 text-xs text-slate-500">
            ({product.numReviews || 0})
          </span>
        </div>

        {/* Price */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-lg font-bold text-indigo-600">
            EGP {currentPrice.toLocaleString("en-EG")}
          </span>

          {discount > 0 && (
            <span className="text-sm text-slate-400 line-through">
              EGP {oldPrice.toLocaleString("en-EG")}
            </span>
          )}
        </div>

        {/* Cart */}
        <button
          type="button"
          disabled={loading || outOfStock}
          onClick={() => {
            setLoading(true);
            setTimeout(() => setLoading(false), 1000);
          }}
          className={`mt-auto flex w-full items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold transition ${
            outOfStock
              ? "cursor-not-allowed bg-slate-100 text-slate-400"
              : "bg-indigo-600 text-white hover:bg-indigo-700"
          }`}
        >
          <FaShoppingCart />
          {outOfStock
            ? "Out of Stock"
            : loading
              ? "Loading..."
              : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
