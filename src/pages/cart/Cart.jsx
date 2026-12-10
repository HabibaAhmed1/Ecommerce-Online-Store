
import { useCallback, useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import {
  ShoppingCart,
  Tag,
  AlertCircle,
  RefreshCw,
  CheckCircle,
} from "lucide-react";

import {
  getCart,
  updateCartItem,
  removeCartItem,
  applyCoupon,
  removeCoupon,
} from "../../api/cart.api";

import CartItem from "../../components/cart/CartItem";

const Cart = () => {
  const { onUpdateCartCount } = useOutletContext() || {};

  const [cart, setCart] = useState({
    items: [],
    subtotal: 0,
    discountAmount: 0,
    total: 0,
    coupon: null,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoadingId, setActionLoadingId] = useState(null);

  const [couponCode, setCouponCode] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  // Normalize API response
  const normalizeCart = (response) => {
    const data = response?.data ?? response;
    const result = data?.data ?? data;

    return {
      ...result,
      items: Array.isArray(result?.items) ? result.items : [],
      subtotal: Number(result?.subtotal || 0),
      discountAmount: Number(result?.discountAmount || 0),
      total: Number(
        result?.total ??
          (Number(result?.subtotal || 0) -
            Number(result?.discountAmount || 0))
      ),
      coupon: result?.coupon || null,
    };
  };

  // Fetch cart
  const fetchCart = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getCart();
      setCart(normalizeCart(response));
    } catch (err) {
      console.error("Get cart error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load your cart. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  // Notification
  const showNotification = (message, type = "success") => {
    setNotification({ message, type });

    window.setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  // Refresh Navbar cart count
  const refreshNavbarCart = async () => {
    try {
      await onUpdateCartCount?.();
    } catch (err) {
      console.error("Navbar cart count update error:", err);
    }
  };

  // Get actual product ID from cart item
  const getProductId = (item) => {
    if (typeof item.product === "string") {
      return item.product;
    }

    return (
      item.product?._id ||
      item.product?.id ||
      item.productId ||
      ""
    );
  };

  // Update quantity
  const handleQuantityChange = async (item, newQuantity) => {
    const productId = getProductId(item);

    if (!productId) {
      showNotification("Product ID is missing.", "error");
      return;
    }

    if (newQuantity < 1) return;

    try {
      setActionLoadingId(productId);

      const response = await updateCartItem({
        productId,
        quantity: newQuantity,
      });

      setCart(normalizeCart(response));

      await refreshNavbarCart();

      showNotification("Cart updated successfully.");
    } catch (err) {
      console.error("Update cart error:", err);

      showNotification(
        err.response?.data?.message ||
          "Unable to update quantity. Please try again.",
        "error"
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  // Remove item
  const handleRemove = async (item) => {
    const productId = getProductId(item);

    if (!productId) {
      showNotification("Product ID is missing.", "error");
      return;
    }

    try {
      setActionLoadingId(productId);

      const response = await removeCartItem(productId);

      setCart(normalizeCart(response));

      await refreshNavbarCart();

      showNotification("Product removed from cart.");
    } catch (err) {
      console.error("Remove cart item error:", err);

      showNotification(
        err.response?.data?.message ||
          "Unable to remove product.",
        "error"
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  // Apply coupon
  const handleApplyCoupon = async (e) => {
    e.preventDefault();

    if (!couponCode.trim()) {
      showNotification("Please enter a coupon code.", "error");
      return;
    }

    try {
      setCouponLoading(true);

      const response = await applyCoupon({
        code: couponCode.trim().toUpperCase(),
      });

      setCart(normalizeCart(response));
      setCouponCode("");

      showNotification(
        response.data?.message || "Coupon applied successfully."
      );
    } catch (err) {
      console.error("Apply coupon error:", err);

      showNotification(
        err.response?.data?.message || "Invalid coupon code.",
        "error"
      );
    } finally {
      setCouponLoading(false);
    }
  };

  // Remove coupon
  const handleRemoveCoupon = async () => {
    try {
      setCouponLoading(true);

      const response = await removeCoupon();

      setCart(normalizeCart(response));

      showNotification("Coupon removed successfully.");
    } catch (err) {
      console.error("Remove coupon error:", err);

      showNotification(
        err.response?.data?.message || "Unable to remove coupon.",
        "error"
      );
    } finally {
      setCouponLoading(false);
    }
  };

  // Format EGP
  const formatPrice = (amount) => {
    return `EGP ${Number(amount || 0).toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })}`;
  };

  // Cart calculations
  const subtotal = cart.subtotal;
  const discount = cart.discountAmount;

  const discountedSubtotal = Math.max(
    0,
    Number(cart.total ?? subtotal - discount)
  );

  const shipping = 0;
  const tax = discountedSubtotal * 0.14;
  const finalTotal = discountedSubtotal + shipping + tax;

  // Loading
  if (loading) {
    return (
      <main className="min-h-[70vh] bg-[#f7f9fc] px-4 py-10 dark:bg-[#0f172a]">
        <div className="mx-auto max-w-[1248px] animate-pulse">
          <div className="mb-8 h-9 w-56 rounded bg-slate-200 dark:bg-slate-700" />

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[2fr_0.97fr]">
            <div className="space-y-6">
              <div className="h-72 rounded-xl bg-white dark:bg-slate-800" />
              <div className="h-28 rounded-xl bg-white dark:bg-slate-800" />
            </div>

            <div className="h-[455px] rounded-xl bg-white dark:bg-slate-800" />
          </div>
        </div>
      </main>
    );
  }

  // Error
  if (error) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#f7f9fc] px-4 dark:bg-[#0f172a]">
        <div className="text-center">
          <AlertCircle className="mx-auto mb-3 h-12 w-12 text-rose-500" />

          <h2 className="text-xl font-semibold text-slate-800 dark:text-white">
            Unable to load cart
          </h2>

          <p className="mt-2 text-sm text-slate-500">{error}</p>

          <button
            onClick={fetchCart}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#5145ed] px-5 py-2.5 text-white"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
        </div>
      </main>
    );
  }

  // Empty Cart
  if (cart.items.length === 0) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#f7f9fc] px-4 dark:bg-[#0f172a]">
        {notification && (
          <div
            className={`fixed right-5 top-24 z-50 flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-white shadow-lg ${
              notification.type === "success"
                ? "bg-emerald-600"
                : "bg-rose-600"
            }`}
          >
            {notification.type === "success" ? (
              <CheckCircle className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            {notification.message}
          </div>
        )}

        <div className="text-center">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#eeecff] dark:bg-slate-800">
            <ShoppingCart className="h-9 w-9 text-[#5145ed]" />
          </div>

          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            Your Cart Is Empty
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link
            to="/shop"
            className="mt-6 inline-flex rounded-lg bg-[#5145ed] px-6 py-3 text-sm font-semibold text-white hover:bg-[#4338ca]"
          >
            Start Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-[#f7f9fc] px-4 py-8 dark:bg-[#0f172a]">

      {/* Notification */}
      {notification && (
        <div
          className={`fixed right-5 top-24 z-50 flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-white shadow-lg ${
            notification.type === "success"
              ? "bg-emerald-600"
              : "bg-rose-600"
          }`}
        >
          {notification.type === "success" ? (
            <CheckCircle className="h-4 w-4" />
          ) : (
            <AlertCircle className="h-4 w-4" />
          )}

          {notification.message}
        </div>
      )}

      <div className="mx-auto max-w-[1248px]">

        <h1 className="mb-8 text-3xl font-bold text-[#1e293b] dark:text-white">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[2fr_0.97fr]">

          {/* Left Side */}
          <div className="space-y-6">

            {/* Cart Items */}
            <section className="rounded-xl border border-[#e2e8f0] bg-white px-6 py-5 dark:border-slate-700 dark:bg-slate-900">
              {cart.items.map((item, index) => {
                const productId = getProductId(item);

                return (
                  <CartItem
                    key={productId || item._id || index}
                    item={item}
                    loading={actionLoadingId === productId}
                    onIncrease={() =>
                      handleQuantityChange(
                        item,
                        Number(item.quantity) + 1
                      )
                    }
                    onDecrease={() =>
                      handleQuantityChange(
                        item,
                        Number(item.quantity) - 1
                      )
                    }
                    onRemove={() => handleRemove(item)}
                    formatPrice={formatPrice}
                  />
                );
              })}
            </section>

            {/* Coupon */}
            <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#1e293b] dark:text-white">
                <Tag className="h-4 w-4" />
                Coupon Code
              </div>

              {cart.coupon ? (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-emerald-600">
                    Applied coupon: <strong>{cart.coupon}</strong>
                  </p>

                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    disabled={couponLoading}
                    className="text-sm font-medium text-rose-500 hover:underline disabled:opacity-50"
                  >
                    {couponLoading ? "Removing..." : "Remove Coupon"}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleApplyCoupon}
                  className="flex flex-col gap-2 sm:flex-row"
                >
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter coupon code"
                    className="min-w-0 flex-1 rounded-lg border border-[#e2e8f0] bg-white px-4 py-2.5 text-sm outline-none placeholder:text-slate-400 focus:border-[#5145ed] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />

                  <button
                    type="submit"
                    disabled={couponLoading}
                    className="rounded-lg border border-[#5145ed] px-5 py-2.5 text-sm font-medium text-[#5145ed] transition hover:bg-[#5145ed] hover:text-white disabled:opacity-50"
                  >
                    {couponLoading ? "Applying..." : "Apply"}
                  </button>
                </form>
              )}
            </section>

            <Link
              to="/shop"
              className="inline-block text-sm font-medium text-[#5145ed] hover:underline"
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* Right Side - Order Summary */}
          <aside className="rounded-xl border border-[#e2e8f0] bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
            <h2 className="mb-5 text-xl font-semibold text-[#1e293b] dark:text-white">
              Order Summary
            </h2>

            <div className="space-y-4 text-sm">

              <div className="flex items-center justify-between gap-3 text-[#64748b] dark:text-slate-300">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              {discount > 0 && (
                <div className="flex items-center justify-between gap-3 text-emerald-600">
                  <span>Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 text-[#64748b] dark:text-slate-300">
                <span>Shipping</span>
                <span className="font-medium text-emerald-600">Free</span>
              </div>

              <div className="flex items-center justify-between gap-3 text-[#64748b] dark:text-slate-300">
                <span>Tax (14%)</span>
                <span>{formatPrice(tax)}</span>
              </div>

              <div className="border-t border-[#e2e8f0] pt-4 dark:border-slate-700">
                <div className="flex items-center justify-between gap-3 font-semibold text-[#1e293b] dark:text-white">
                  <span>Total</span>
                  <span className="text-[#5145ed]">
                    {formatPrice(finalTotal)}
                  </span>
                </div>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-6 flex w-full items-center justify-center rounded-lg bg-[#5145ed] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#4338ca]"
            >
              Proceed to Checkout
            </Link>

            <Link
              to="/shop"
              className="mt-3 block text-center text-sm font-medium text-[#5145ed] hover:underline"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Cart;
