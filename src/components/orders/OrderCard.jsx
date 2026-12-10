
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function OrderCard({ order }) {
  if (!order) return null;

  const orderId = order._id || order.id;

  const orderNumber =
    order.orderNumber ||
    order.orderCode ||
    (orderId ? orderId.slice(-8) : "--------");

  const status = String(order.status || "pending").toLowerCase();

  const statusStyles = {
    confirmed: "bg-blue-100 text-blue-600",
    delivered: "bg-emerald-100 text-emerald-600",
    cancelled: "bg-red-100 text-red-600",
    canceled: "bg-red-100 text-red-600",
    pending: "bg-amber-100 text-amber-600",
    processing: "bg-indigo-100 text-indigo-600",
    shipped: "bg-purple-100 text-purple-600",
  };

  const statusLabels = {
    confirmed: "Confirmed",
    delivered: "Delivered",
    cancelled: "Cancelled",
    canceled: "Cancelled",
    pending: "Pending",
    processing: "Processing",
    shipped: "Shipped",
  };

  const orderDate = order.createdAt || order.date;

  const formattedDate = orderDate
    ? new Date(orderDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Date unavailable";

  const total =
    order.totalPrice ??
    order.totalAmount ??
    order.total ??
    order.finalAmount ??
    0;

  const items =
    order.orderItems ||
    order.items ||
    order.products ||
    [];

  const itemsCount =
    order.itemsCount ??
    (Array.isArray(items)
      ? items.reduce(
          (total, item) =>
            total + Number(item.quantity || 1),
          0
        )
      : 0);

  return (
    <Link
      to={`/orders/${orderId}`}
      className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-[#14192D]"
    >
      {/* Order Information */}
      <div className="min-w-0 space-y-1.5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-bold text-slate-900 dark:text-white">
            #{String(orderNumber).toUpperCase()}
          </span>

          {/* Status Badge */}
          <span
            className={`keep-dark-text rounded-full px-3 py-1 text-xs font-semibold ${
              statusStyles[status] ||
              "bg-slate-100 text-slate-600"
            }`}
          >
            {statusLabels[status] ||
              status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          {formattedDate}
        </p>

        <p className="text-sm text-slate-400 dark:text-slate-400">
          {itemsCount} item(s)
        </p>
      </div>

      {/* Total */}
      <div className="flex shrink-0 items-center gap-3">
        <span className="text-base font-bold text-[#5238E8] sm:text-lg">
          EGP{" "}
          {Number(total).toLocaleString("en-US", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
          })}
        </span>

        <ChevronRight className="h-5 w-5 text-slate-400" />
      </div>
    </Link>
  );
}
