
import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { CheckCircle2, Package, ShoppingBag } from "lucide-react";
import { getOrderById } from "../api/orders.api";

function OrderSuccess() {
  const { orderId } = useParams();
  const location = useLocation();

  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!location.state?.order);
  const [error, setError] = useState("");

  useEffect(() => {
    // لو بيانات الطلب موجودة بالفعل من Checkout
    if (location.state?.order) {
      setOrder(location.state.order);
      setLoading(false);
      return;
    }

    // لو الصفحة اتفتحت مباشرة، نجيب بيانات الطلب
    const fetchOrder = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getOrderById(orderId);
        const fetchedOrder =
          response.data?.order ||
          response.data?.data?.order;

        if (!fetchedOrder) {
          throw new Error("Order not found.");
        }

        setOrder(fetchedOrder);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load your order."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, location.state?.order]);

  if (loading) {
    return (
      <main className="flex min-h-[440px] items-center justify-center bg-slate-50 dark:bg-[#14192D]">
        <p className="text-slate-500">Loading order...</p>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="flex min-h-[440px] items-center justify-center bg-slate-50 px-4 dark:bg-[#14192D]">
        <div className="text-center">
          <p className="mb-5 text-rose-500">
            {error || "Order not found."}
          </p>

          <Link
            to="/orders"
            className="font-medium text-indigo-600 hover:underline"
          >
            Back to My Orders
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-[440px] items-center justify-center bg-slate-50 px-4 py-16 dark:bg-[#14192D]">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">

        {/* Success Icon */}
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
          <CheckCircle2 className="h-11 w-11 text-green-600" />
        </div>

        {/* Success Message */}
        <h1 className="mb-3 text-2xl font-bold text-slate-800 dark:text-white md:text-3xl">
          Order Placed Successfully!
        </h1>

        <p className="mb-3 text-base text-slate-500 dark:text-slate-400">
          Thank you for your purchase. Your order has been confirmed.
        </p>

        {/* Order ID */}
        <p className="mb-9 text-sm text-slate-400">
          Order ID:{" "}
          <span className="font-medium text-indigo-600 dark:text-indigo-400">
            #{order._id || orderId}
          </span>
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">

          <Link
            to={`/orders/${order._id || orderId}`}
            className="inline-flex min-w-[193px] items-center justify-center gap-2 rounded-lg border border-indigo-500 px-6 py-3 font-medium text-indigo-600 transition hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/40"
          >
            <Package className="h-4 w-4" />
            Track My Order
          </Link>

          <Link
            to="/shop"
            className="inline-flex min-w-[219px] items-center justify-center gap-2 rounded-lg bg-[#5141E8] px-6 py-3 font-medium text-white transition hover:bg-[#4333D5]"
          >
            <ShoppingBag className="h-4 w-4" />
            Continue Shopping
          </Link>

        </div>
      </div>
    </main>
  );
}

export default OrderSuccess;
