import { useCallback, useEffect, useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { getMyOrders } from "../../api/orders.api";

import OrderCard from "../../components/orders/OrderCard";
import OrdersLoading from "../../components/orders/OrdersLoading";
import EmptyOrders from "../../components/orders/EmptyOrders";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMyOrders();

      const data = response?.data;

      const ordersList =
        Array.isArray(data) ? data :
        Array.isArray(data?.orders) ? data.orders :
        Array.isArray(data?.data?.orders) ? data.data.orders :
        Array.isArray(data?.data) ? data.data :
        [];

      setOrders(ordersList);
    } catch (err) {
      console.error("Failed to fetch orders:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load your orders. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return (
    <section className="min-h-[calc(100vh-80px)] w-full bg-[#F8FAFC] px-4 py-8 dark:bg-[#0F1425] sm:px-6">
      <div className="mx-auto max-w-[864px]">

        {/* Page Title */}
        <h1 className="mb-8 text-2xl font-bold text-slate-900 dark:text-white">
          My Orders
        </h1>

        {/* Loading */}
        {loading && <OrdersLoading />}

        {/* Error */}
        {!loading && error && (
          <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white px-6 py-14 text-center dark:border-slate-800 dark:bg-[#14192D]">
            <AlertCircle className="mb-3 h-10 w-10 text-red-500" />

            <h2 className="font-semibold text-slate-800 dark:text-white">
              Unable to load orders
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {error}
            </p>

            <button
              type="button"
              onClick={fetchOrders}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#5238E8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#462CD9]"
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </button>
          </div>
        )}

        {/* Empty Orders */}
        {!loading && !error && orders.length === 0 && (
          <EmptyOrders />
        )}

        {/* Orders List */}
        {!loading && !error && orders.length > 0 && (
          <div className="space-y-4">
            {orders.map((order) => (
              <OrderCard
                key={order._id || order.id}
                order={order}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
