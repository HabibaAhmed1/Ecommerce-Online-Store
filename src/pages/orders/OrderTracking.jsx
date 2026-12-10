import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  getOrderById,
  cancelOrder,
} from "../../api/orders.api";

const steps = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
];

const formatPrice = (price) =>
  `EGP ${Number(price || 0).toLocaleString("en-EG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;

const OrderTracking = () => {
  const { orderId } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelling, setCancelling] = useState(false);

  // Get Order Details
  const fetchOrder = useCallback(async () => {
    if (!orderId || orderId === "undefined") {
      setError("Order ID is missing.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await getOrderById(orderId);

      const data =
        response.data?.order ||
        response.data?.data?.order ||
        response.data?.data ||
        response.data;

      setOrder(data);
    } catch (err) {
      console.error("Get Order Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load order details."
      );
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    fetchOrder();
  }, [fetchOrder]);

  // Cancel Order
  const handleCancelOrder = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmed) return;

    try {
      setCancelling(true);

      await cancelOrder(orderId);
      await fetchOrder();

      alert("Order cancelled successfully.");
    } catch (err) {
      console.error("Cancel Order Error:", err);

      alert(
        err.response?.data?.message ||
          "Unable to cancel this order."
      );
    } finally {
      setCancelling(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <main className="min-h-screen bg-[#f7f9fc] flex items-center justify-center">
        <p className="text-gray-500">Loading order...</p>
      </main>
    );
  }

  // Error
  if (error || !order) {
    return (
      <main className="min-h-screen bg-[#f7f9fc] flex flex-col items-center justify-center gap-4">
        <p className="text-red-500">
          {error || "Order not found."}
        </p>

        <Link
          to="/orders"
          className="font-medium text-violet-600 hover:underline"
        >
          Back to My Orders
        </Link>
      </main>
    );
  }

  // Order Data
  const status = String(
    order.status || order.orderStatus || "Pending"
  );

  const normalizedStatus = status.toLowerCase();

  const currentStep = steps.findIndex(
    (step) => step.toLowerCase() === normalizedStatus
  );

  const activeStep = currentStep === -1 ? 0 : currentStep;

  const cancelled = normalizedStatus === "cancelled";

  const canCancel = ![
    "cancelled",
    "shipped",
    "delivered",
  ].includes(normalizedStatus);

  const orderNumber =
    order.orderNumber || order._id || orderId;

  const items =
    order.items || order.orderItems || order.products || [];

  const shipping =
    order.shippingAddress ||
    order.address ||
    order.shipping ||
    {};

  const customerName =
    shipping.fullName ||
    shipping.name ||
    order.user?.name ||
    "Customer";

  const address =
    shipping.address || shipping.street || "";

  const city = shipping.city || "";
  const country = shipping.country || "";
  const phone = shipping.phone || "";

  const paymentMethod =
    order.paymentMethod ||
    order.payment?.method ||
    "Cash";

  const total =
    order.totalPrice ??
    order.totalAmount ??
    order.total ??
    order.grandTotal ??
    0;

  return (
    <main className="min-h-screen bg-[#f7f9fc] px-4 pt-8 pb-8">
      <div className="mx-auto w-full max-w-[864px]">

        {/* Header */}
        <header className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold leading-8 text-[#1e293b]">
              Order Details
            </h1>

            <p className="mt-1 text-sm text-[#71849e]">
              Order #{String(orderNumber).slice(-8).toUpperCase()}
            </p>
          </div>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
              cancelled
                ? "bg-red-100 text-red-600"
                : "bg-[#dbeafe] text-[#2563eb]"
            }`}
          >
            {status}
          </span>
        </header>

        {/* Order Progress */}
        <section className="mb-6 rounded-xl border border-[#e3eaf2] bg-white px-6 py-6">
          <h2 className="mb-5 text-base font-semibold text-[#1e293b]">
            Order Progress
          </h2>

          {cancelled ? (
            <p className="rounded-lg bg-red-50 p-3 text-center text-sm text-red-600">
              This order has been cancelled.
            </p>
          ) : (
            <div className="relative px-4">

              {/* Background Line */}
              <div className="absolute left-4 right-4 top-4 h-[2px] bg-[#e2e8f0]" />

              {/* Progress Line */}
              <div
                className="absolute left-4 top-4 h-[2px] bg-[#5946ed] transition-all duration-500"
                style={{
                  width: `calc((100% - 32px) * ${activeStep / 4})`,
                }}
              />

              {/* Steps */}
              <div className="relative flex justify-between">
                {steps.map((step, index) => {
                  const completed = index <= activeStep;

                  return (
                    <div
                      key={step}
                      className="flex flex-col items-center"
                    >
                      <div
                        className={`z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm ${
                          completed
                            ? "border-[#5946ed] bg-[#5946ed] text-white"
                            : "border-[#e2e8f0] bg-[#e2e8f0] text-[#94a3b8]"
                        }`}
                      >
                        {completed ? (
                          <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <circle cx="12" cy="12" r="9" />
                            <path d="m8 12 3 3 5-6" />
                          </svg>
                        ) : (
                          <span className="h-3.5 w-3.5 rounded-full border-2 border-[#94a3b8]" />
                        )}
                      </div>

                      <span
                        className={`mt-2 whitespace-nowrap text-xs ${
                          completed
                            ? "font-medium text-[#5946ed]"
                            : "text-[#94a3b8]"
                        }`}
                      >
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Items */}
        <section className="mb-6 rounded-xl border border-[#e3eaf2] bg-white px-6 py-6">
          <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-[#1e293b]">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-[#6554ff]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m12 2 8 4.5v10L12 21l-8-4.5v-10L12 2Z" />
              <path d="m4 6.5 8 4.5 8-4.5M12 11v10M8 4.3l8 4.5" />
            </svg>

            Items
          </h2>

          <div className="space-y-4">
            {items.length > 0 ? (
              items.map((item, index) => {
                const product = item.product || item;

                const quantity =
                  item.quantity || item.qty || 1;

                const price =
                  item.price ??
                  item.unitPrice ??
                  product.price ??
                  product.discountPrice ??
                  0;

                const itemTotal =
                  item.subtotal ??
                  item.totalPrice ??
                  item.total ??
                  Number(price) * Number(quantity);

                const image =
                  product.images?.[0]?.url ||
                  product.image ||
                  product.thumbnail;

                return (
                  <div
                    key={item._id || product._id || index}
                    className="flex min-h-14 items-center gap-4"
                  >
                    {image ? (
                      <img
                        src={image}
                        alt={product.name || "Product"}
                        className="h-14 w-14 shrink-0 rounded-lg bg-[#e2e8f0] object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[#e2e8f0] text-sm font-medium text-[#94a3b8]">
                        Item
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="text-base font-medium text-[#26364d]">
                        {product.name || product.title || "Item"}
                      </p>

                      <p className="text-xs text-[#94a3b8]">
                        Qty: {quantity} × {formatPrice(price)}
                      </p>
                    </div>

                    <p className="whitespace-nowrap text-sm font-semibold text-[#26364d]">
                      {formatPrice(itemTotal)}
                    </p>
                  </div>
                );
              })
            ) : (
              <p className="text-sm text-gray-400">
                No items found.
              </p>
            )}
          </div>
        </section>

        {/* Shipping & Payment */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {/* Shipping Address */}
          <section className="rounded-xl border border-[#e3eaf2] bg-white px-6 py-6">
            <h2 className="mb-3 flex items-center gap-2 text-base font-semibold text-[#1e293b]">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-[#6554ff]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>

              Shipping Address
            </h2>

            <div className="space-y-0.5 text-sm leading-5 text-[#52647c]">
              <p>{customerName}</p>

              {address && <p>{address}</p>}

              {(city || country) && (
                <p>
                  {[city, country].filter(Boolean).join(", ")}
                </p>
              )}

              {phone && <p>{phone}</p>}
            </div>
          </section>

          {/* Payment */}
          <section className="rounded-xl border border-[#e3eaf2] bg-white px-6 py-6">
            <h2 className="mb-3 flex items-center gap-2 text-base font-semibold text-[#1e293b]">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-[#6554ff]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <path d="M2 10h20" />
              </svg>

              Payment
            </h2>

            <p className="text-sm capitalize text-[#52647c]">
              {String(paymentMethod).replaceAll("_", " ")}
            </p>

            <div className="my-4 border-t border-[#e3eaf2]" />

            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#26364d]">
                Total
              </span>

              <strong className="text-sm text-[#5946ed]">
                {formatPrice(total)}
              </strong>
            </div>

            <p className="mt-2 text-xs text-[#94a3b8]">
              Placed on{" "}
              {order.createdAt
                ? new Date(order.createdAt).toLocaleDateString(
                    "en-US",
                    {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    }
                  )
                : "Date not available"}
            </p>
          </section>
        </div>

        {/* Cancel Order */}
        {canCancel && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={handleCancelOrder}
              disabled={cancelling}
              className="flex items-center gap-2 rounded-lg bg-[#ef0011] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="m9 9 6 6m0-6-6 6" />
              </svg>

              {cancelling ? "Cancelling..." : "Cancel Order"}
            </button>
          </div>
        )}

      </div>
    </main>
  );
};

export default OrderTracking;