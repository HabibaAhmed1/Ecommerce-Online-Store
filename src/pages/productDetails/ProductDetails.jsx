
import { useEffect, useState } from "react";
import {
  Link,
  useParams,
  useOutletContext,
} from "react-router-dom";

import {
  Heart,
  ShoppingCart,
  Star,
  StarHalf,
  Minus,
  Plus,
  Loader2,
  ArrowLeft,
  Truck,
  ShieldCheck,
} from "lucide-react";

import { getProductById, getProducts } from "../../api/products.api";
import { addToCart } from "../../api/cart.api";
import { addToWishlist } from "../../api/wishlist.api";

const ProductDetails = () => {
  const { id } = useParams();

  const {
    onUpdateCartCount,
    onUpdateWishlistCount,
  } = useOutletContext() || {};

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  const [loading, setLoading] = useState(true);
  const [cartLoading, setCartLoading] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch Product Details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setMessage("");

        const response = await getProductById(id);

        const item =
          response.data?.product ||
          response.data?.data?.product ||
          response.data?.data ||
          response.data;

        setProduct(item);
        setSelectedImage(0);
        setQuantity(1);

        // Fetch Related Products
        const productsResponse = await getProducts();

        const list =
          productsResponse.data?.products ||
          productsResponse.data?.data?.products ||
          productsResponse.data?.data ||
          (Array.isArray(productsResponse.data)
            ? productsResponse.data
            : []);

        const related = Array.isArray(list)
          ? list
              .filter(
                (p) =>
                  p._id !== item._id &&
                  p.category === item.category
              )
              .slice(0, 4)
          : [];

        setRelatedProducts(related);
      } catch (error) {
        console.error("Product details error:", error);

        setMessage(
          error.response?.data?.message ||
            "Unable to load product details."
        );

        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  // Product Images
  const images = product?.images?.length
    ? product.images
        .map((image) =>
          typeof image === "string" ? image : image.url
        )
        .filter(Boolean)
    : [];

  // Prices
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

  // Stock
  const stock = Number(product?.stock || 0);
  const isOutOfStock = stock <= 0;

  // Rating
  const rating = Math.min(
    5,
    Math.max(0, Number(product?.averageRating) || 0)
  );

  const reviews = Array.isArray(product?.reviews)
    ? product.reviews
    : [];

  const reviewsCount = Number(
    product?.numReviews ?? reviews.length
  );

  // Format Price
  const formatPrice = (value) =>
    `EGP ${Number(value).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  // Reusable Rating Stars
  const RatingStars = ({ value = 0, size = 20 }) => {
    const safeRating = Math.min(5, Math.max(0, Number(value) || 0));

    return (
      <div
        className="flex items-center gap-1"
        aria-label={`Rating: ${safeRating} out of 5`}
      >
        {Array.from({ length: 5 }).map((_, index) => {
          const isFull = safeRating >= index + 1;
          const isHalf =
            !isFull && safeRating >= index + 0.5;

          if (isHalf) {
            return (
              <StarHalf
                key={index}
                size={size}
                strokeWidth={1.5}
                className="text-amber-400"
                style={{ fill: "#FBBF24" }}
              />
            );
          }

          return (
            <Star
              key={index}
              size={size}
              strokeWidth={1.5}
              className={
                isFull
                  ? "text-amber-400"
                  : "text-slate-300 dark:text-slate-600"
              }
              style={{
                fill: isFull ? "#FBBF24" : "transparent",
              }}
            />
          );
        })}
      </div>
    );
  };

  // Add to Cart
  const handleAddToCart = async () => {
    if (isOutOfStock || cartLoading) return;

    try {
      setCartLoading(true);
      setMessage("");

      await addToCart({
        productId: product._id,
        quantity,
      });

      await onUpdateCartCount?.();

      setMessage("Product added to cart successfully.");
    } catch (error) {
      console.error("Add to cart error:", error);

      setMessage(
        error.response?.data?.message ||
          "Could not add product to cart."
      );
    } finally {
      setCartLoading(false);
    }
  };

  // Add to Wishlist
  const handleWishlist = async () => {
    if (wishlistLoading) return;

    try {
      setWishlistLoading(true);
      setMessage("");

      await addToWishlist(product._id);

      await onUpdateWishlistCount?.();

      setMessage("Product added to wishlist successfully.");
    } catch (error) {
      console.error("Wishlist error:", error);

      setMessage(
        error.response?.data?.message ||
          "Could not add product to wishlist."
      );
    } finally {
      setWishlistLoading(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 dark:bg-[#0F172A]">
        <Loader2 className="h-8 w-8 animate-spin text-[#5238E8]" />
      </div>
    );
  }

  // Product Not Found
  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-5 text-center bg-slate-50 dark:bg-[#0F172A]">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">
          Product not found
        </h2>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          {message}
        </p>

        <Link
          to="/shop"
          className="rounded-lg bg-[#5238E8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#462CD9]"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-4 py-8 text-slate-800 dark:bg-[#0F172A] dark:text-white md:px-8 lg:px-14">

      {/* Back to Shop */}
      <Link
        to="/shop"
        className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-[#5238E8] dark:text-slate-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Shop
      </Link>

      {/* Main Product Section */}
      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">

        {/* Product Images */}
        <div className="flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#14192D]">

          {images.length > 0 ? (
            <>
              <div className="flex h-[350px] w-full items-center justify-center md:h-[440px]">
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              </div>

              {images.length > 1 && (
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setSelectedImage(index)}
                      className={`h-16 w-16 overflow-hidden rounded-lg border-2 bg-white p-1 ${
                        selectedImage === index
                          ? "border-[#5238E8]"
                          : "border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="text-sm text-slate-400">
              No product image available
            </div>
          )}
        </div>

        {/* Product Information */}
        <div className="flex flex-col pt-1">

          {/* Brand and Category */}
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              {product.brand || "Brand"}
            </span>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {product.category || "Category"}
            </span>
          </div>

          {/* Name */}
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
            {product.name}
          </h1>

          {/* Rating and Stock */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <RatingStars value={rating} size={20} />

            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {rating > 0 ? rating.toFixed(1) : "0.0"}
            </span>

            <span className="text-sm text-slate-500 dark:text-slate-400">
              ({reviewsCount})
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                isOutOfStock
                  ? "bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-300"
                  : "bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300"
              }`}
            >
              {isOutOfStock ? "Out of Stock" : "In Stock"}
            </span>
          </div>

          {/* Price */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-bold text-[#5238E8]">
              {formatPrice(currentPrice)}
            </span>

            {hasDiscount && (
              <>
                <span className="text-lg text-slate-400 line-through">
                  {formatPrice(originalPrice)}
                </span>

                <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-600 dark:bg-rose-950 dark:text-rose-300">
                  -{discountPercentage}%
                </span>
              </>
            )}
          </div>

          {/* Quantity and Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-4">

            {/* Quantity */}
            <div className="flex h-11 items-center overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-[#14192D]">
              <button
                type="button"
                onClick={() =>
                  setQuantity((prev) => Math.max(1, prev - 1))
                }
                disabled={quantity <= 1}
                className="flex h-full w-10 items-center justify-center text-slate-500 transition hover:bg-slate-100 disabled:opacity-40 dark:hover:bg-slate-800"
              >
                <Minus className="h-4 w-4" />
              </button>

              <span className="flex h-full min-w-10 items-center justify-center border-x border-slate-200 px-3 text-sm dark:border-slate-700">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((prev) =>
                    Math.min(stock, prev + 1)
                  )
                }
                disabled={quantity >= stock}
                className="flex h-full w-10 items-center justify-center text-slate-500 transition hover:bg-slate-100 disabled:opacity-40 dark:hover:bg-slate-800"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* Add to Cart */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={cartLoading || isOutOfStock}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#5238E8] px-5 text-sm font-semibold text-white transition hover:bg-[#462CD9] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none sm:min-w-[220px]"
            >
              {cartLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <ShoppingCart className="h-5 w-5" />
              )}

              {cartLoading ? "Adding..." : "Add to Cart"}
            </button>

            {/* Wishlist */}
            <button
              type="button"
              onClick={handleWishlist}
              disabled={wishlistLoading}
              aria-label="Add to wishlist"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-[#5238E8] hover:text-[#5238E8] disabled:opacity-50 dark:border-slate-700 dark:bg-[#14192D]"
            >
              {wishlistLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Heart className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Feedback Message */}
          {message && (
            <p
              role="status"
              className="mt-4 rounded-lg bg-indigo-50 px-4 py-3 text-sm text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300"
            >
              {message}
            </p>
          )}

          {/* Short Description */}
          <p className="mt-7 whitespace-pre-line text-sm leading-7 text-slate-600 dark:text-slate-300">
            {product.shortDescription || product.description}
          </p>

          {/* Benefits */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 dark:border-slate-800 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <Truck className="h-6 w-6 text-[#5238E8]" />

              <div>
                <p className="text-sm font-semibold">
                  Fast Delivery
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Reliable shipping service
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-[#5238E8]" />

              <div>
                <p className="text-sm font-semibold">
                  Secure Shopping
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Safe and secure checkout
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description and Reviews */}
      <section className="mx-auto mt-16 max-w-[1440px]">

        {/* Tabs */}
        <div className="flex gap-8 border-b border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab("description")}
            className={`border-b-2 px-5 py-4 text-sm font-medium transition ${
              activeTab === "description"
                ? "border-[#5238E8] text-[#5238E8]"
                : "border-transparent text-slate-500 hover:text-[#5238E8]"
            }`}
          >
            Description
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("reviews")}
            className={`border-b-2 px-5 py-4 text-sm font-medium transition ${
              activeTab === "reviews"
                ? "border-[#5238E8] text-[#5238E8]"
                : "border-transparent text-slate-500 hover:text-[#5238E8]"
            }`}
          >
            Reviews ({reviewsCount})
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "description" ? (
          <div className="max-w-4xl py-8">
            <h3 className="mb-4 text-lg font-semibold">
              Product Description
            </h3>

            <p className="whitespace-pre-line text-sm leading-8 text-slate-600 dark:text-slate-300">
              {product.description || "No description available."}
            </p>
          </div>
        ) : (
          <div className="max-w-4xl py-8">
            <h3 className="mb-6 text-lg font-semibold">
              Customer Reviews
            </h3>

            {reviews.length > 0 ? (
              <div className="space-y-5">
                {reviews.map((review, index) => (
                  <div
                    key={review._id || index}
                    className="border-b border-slate-200 pb-5 dark:border-slate-800"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-[#5238E8] dark:bg-indigo-950">
                        <span className="text-sm font-bold">
                          {(
                            review.user?.name ||
                            review.username ||
                            review.name ||
                            "C"
                          )
                            .charAt(0)
                            .toUpperCase()}
                        </span>
                      </div>

                      <div>
                        <p className="text-sm font-semibold">
                          {review.user?.name ||
                            review.username ||
                            review.name ||
                            "Customer"}
                        </p>

                        <p className="text-xs text-slate-400">
                          {review.createdAt
                            ? new Date(
                                review.createdAt
                              ).toLocaleDateString()
                            : ""}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3">
                      <RatingStars
                        value={Number(review.rating || 0)}
                        size={17}
                      />
                    </div>

                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                      {review.comment || review.text}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No reviews yet. Be the first to review this product.
              </p>
            )}
          </div>
        )}
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mx-auto mt-12 max-w-[1440px]">
          <h2 className="mb-6 text-2xl font-bold">
            Related Products
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => {
              const itemImage =
                typeof item.images?.[0] === "string"
                  ? item.images[0]
                  : item.images?.[0]?.url;

              const itemPrice = Number(
                item.discountPrice || item.price || 0
              );

              const itemRating = Number(item.averageRating || 0);

              const itemReviewsCount = Number(
                item.numReviews ?? item.reviews?.length ?? 0
              );

              return (
                <Link
                  key={item._id}
                  to={`/products/${item._id}`}
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    })
                  }
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-[#14192D]"
                >
                  <div className="flex h-56 items-center justify-center bg-slate-50 p-5 dark:bg-slate-800">
                    {itemImage ? (
                      <img
                        src={itemImage}
                        alt={item.name}
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <span className="text-sm text-slate-400">
                        No Image
                      </span>
                    )}
                  </div>

                  <div className="p-4">
                    <span className="text-xs text-indigo-600 dark:text-indigo-400">
                      {item.category}
                    </span>

                    <h3 className="mt-2 line-clamp-1 text-sm font-semibold">
                      {item.name}
                    </h3>

                    <div className="mt-2 flex items-center gap-2">
                      <RatingStars value={itemRating} size={14} />
                      <span className="text-xs text-slate-400">
                        ({itemReviewsCount})
                      </span>
                    </div>

                    <p className="mt-3 font-bold text-[#5238E8]">
                      {formatPrice(itemPrice)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
