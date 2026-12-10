
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useSearchParams } from "react-router-dom";

import { getProducts } from "../../api/products.api";
import ProductCard from "../../components/products/ProductCard";

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const getCategoryFromUrl = (value) => {
    const normalized = (value || "").trim().toLowerCase();

    if (
      normalized === "electronics" ||
      normalized === "electronic"
    ) {
      return "electronics";
    }

    if (
      normalized === "أجهزة إلكترونية" ||
      normalized === "اجهزة الكترونية" ||
      normalized === "arabic-electronics"
    ) {
      return "arabic-electronics";
    }

    return "all";
  };

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filters
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(() =>
    getCategoryFromUrl(searchParams.get("category"))
  );
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("default");

  // Update category when URL changes
  useEffect(() => {
    setCategory(
      getCategoryFromUrl(searchParams.get("category"))
    );
  }, [searchParams]);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getProducts();
        const data = response?.data;

        const list = Array.isArray(data)
          ? data
          : data?.products ||
            data?.data?.products ||
            data?.data ||
            [];

        setProducts(Array.isArray(list) ? list : []);
      } catch (err) {
        console.error("Failed to fetch products:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Get category name
  const getCategoryName = (product) => {
    const value = product?.category;

    if (typeof value === "object" && value !== null) {
      return (
        value.name ||
        value.title ||
        value.categoryName ||
        ""
      )
        .toString()
        .trim()
        .toLowerCase();
    }

    return (value || "").toString().trim().toLowerCase();
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (search.trim()) {
      const searchValue = search.trim().toLowerCase();

      result = result.filter((product) => {
        const name = (
          product.name ||
          product.title ||
          ""
        ).toLowerCase();

        const productCategory = getCategoryName(product);

        return (
          name.includes(searchValue) ||
          productCategory.includes(searchValue)
        );
      });
    }

    // Category
    if (category !== "all") {
      result = result.filter((product) => {
        const productCategory = getCategoryName(product);

        if (category === "electronics") {
          return (
            productCategory === "electronics" ||
            productCategory === "electronic"
          );
        }

        if (category === "arabic-electronics") {
          return (
            productCategory === "أجهزة إلكترونية" ||
            productCategory === "اجهزة الكترونية"
          );
        }

        return productCategory === category.toLowerCase();
      });
    }

    // Minimum price
    if (minPrice !== "") {
      result = result.filter(
        (product) => Number(product.price || 0) >= Number(minPrice)
      );
    }

    // Maximum price
    if (maxPrice !== "") {
      result = result.filter(
        (product) => Number(product.price || 0) <= Number(maxPrice)
      );
    }

    // Sorting
    if (sortBy === "price-low") {
      result.sort(
        (a, b) => Number(a.price || 0) - Number(b.price || 0)
      );
    } else if (sortBy === "price-high") {
      result.sort(
        (a, b) => Number(b.price || 0) - Number(a.price || 0)
      );
    } else if (sortBy === "name") {
      result.sort((a, b) =>
        (a.name || a.title || "").localeCompare(
          b.name || b.title || ""
        )
      );
    }

    return result;
  }, [products, search, category, minPrice, maxPrice, sortBy]);

  // Change category and URL
  const handleCategoryChange = (value) => {
    setCategory(value);

    if (value === "all") {
      searchParams.delete("category");
    } else if (value === "electronics") {
      searchParams.set("category", "Electronics");
    } else {
      searchParams.set("category", "أجهزة إلكترونية");
    }

    setSearchParams(searchParams);
  };

  // Clear filters
  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("default");
    setSearchParams({});
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 px-5 py-8 dark:bg-[#0F1425]">
      <div className="mx-auto max-w-[1280px]">

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="h-[50px] w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-700 outline-none transition focus:border-[#635BFF] dark:border-slate-700 dark:bg-[#14192D] dark:text-white"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[240px_minmax(0,1fr)]">

          {/* LEFT SIDEBAR */}
          <aside className="space-y-7">

            {/* Category */}
            <div>
              <h2 className="mb-4 text-base font-bold text-slate-800 dark:text-white">
                Category
              </h2>

              <div className="space-y-3">

                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
                  <input
                    type="radio"
                    name="category"
                    value="all"
                    checked={category === "all"}
                    onChange={() => handleCategoryChange("all")}
                    className="h-3.5 w-3.5 accent-[#5238E8]"
                  />
                  All
                </label>

                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
                  <input
                    type="radio"
                    name="category"
                    value="electronics"
                    checked={category === "electronics"}
                    onChange={() => handleCategoryChange("electronics")}
                    className="h-3.5 w-3.5 accent-[#5238E8]"
                  />
                  Electronics
                </label>

                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
                  <input
                    type="radio"
                    name="category"
                    value="arabic-electronics"
                    checked={category === "arabic-electronics"}
                    onChange={() => handleCategoryChange("arabic-electronics")}
                    className="h-3.5 w-3.5 accent-[#5238E8]"
                  />
                  أجهزة إلكترونية
                </label>

              </div>
            </div>

            {/* Price Range */}
            <div>
              <h2 className="mb-4 text-base font-bold text-slate-800 dark:text-white">
                Price Range
              </h2>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min="0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Min"
                  className="h-[38px] w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#635BFF] dark:border-slate-700 dark:bg-[#14192D] dark:text-white"
                />

                <input
                  type="number"
                  min="0"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max"
                  className="h-[38px] w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#635BFF] dark:border-slate-700 dark:bg-[#14192D] dark:text-white"
                />
              </div>
            </div>

            {/* Sort By */}
            <div>
              <h2 className="mb-4 text-base font-bold text-slate-800 dark:text-white">
                Sort By
              </h2>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-[38px] w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none focus:border-[#635BFF] dark:border-slate-700 dark:bg-[#14192D] dark:text-white"
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>

            {/* Clear Filters */}
            <button
              type="button"
              onClick={clearFilters}
              className="h-[39px] w-full rounded-lg border border-[#635BFF] text-sm font-medium text-[#635BFF] transition hover:bg-[#635BFF] hover:text-white"
            >
              Clear All Filters
            </button>

          </aside>

          {/* RIGHT PRODUCTS SECTION */}
          <main>
            {loading ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-[430px] animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800"
                  />
                ))}
              </div>
            ) : error ? (
              <div className="rounded-xl bg-white p-8 text-center text-rose-500 dark:bg-[#14192D]">
                {error}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-[#14192D]">
                <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                  No products found
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Try changing your search or filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 rounded-lg bg-[#5238E8] px-5 py-2 text-sm text-white"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product._id || product.id}
                    product={product}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Shop;
