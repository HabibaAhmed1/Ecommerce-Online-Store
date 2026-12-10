
import { useEffect, useState } from "react";
import { getProducts } from "../../api/products.api";
import FeaturedProduct from "./FeaturedProduct";

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const response = await getProducts();

        const data =
          Array.isArray(response) ? response :
          Array.isArray(response?.data) ? response.data :
          response?.data?.products ??
          response?.products ??
          response?.data?.data ??
          [];

        setProducts(data.slice(0, 4));
      } catch (err) {
        console.error("Failed to fetch featured products:", err);
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-[460px] animate-pulse rounded-xl bg-slate-100 dark:bg-[#14192D]"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <p className="py-10 text-center text-red-500 dark:text-red-400">
        {error}
      </p>
    );
  }

  if (!products.length) {
    return (
      <p className="py-10 text-center text-slate-500 dark:text-slate-400">
        No products available.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <FeaturedProduct
          key={product._id}
          product={product}
        />
      ))}
    </div>
  );
}
