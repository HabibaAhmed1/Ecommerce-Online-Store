
import { useEffect, useState } from "react";
import Profile from "./pages/profile/Profile";
import {
  Routes,
  Route,
  Link,
  Outlet,
  useLocation,
} from "react-router-dom";

import { useAuth } from "./context/AuthContext";

import { getProducts } from "./api/products.api";
import { getWishlist } from "./api/wishlist.api";

// Pages
import Home from "./pages/home/Home";
import Login from "./pages/auth/login/Login";
import ProductDetails from "./pages/ProductDetails";
import EditProduct from "./pages/EditProduct";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import OrderTracking from "./pages/OrderTracking";
import Wishlist from "./pages/Wishlist";

// Layout & Routes
import MainLayout from "./components/Layout/MainLayout";
import ProtectedRoutes from "./components/ProtectedRoutes";

import "./App.css";
import "./styles/checkout.css";

// Products Quick Bar
function ProductsQuickBar() {
  const [products, setProducts] = useState([]);
  const [selectedId, setSelectedId] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getProducts();

        const list =
          res.data?.products ||
          res.data?.data?.products ||
          res.data?.data ||
          (Array.isArray(res.data) ? res.data : []);

        const validList = Array.isArray(list) ? list : [];

        setProducts(validList);

        if (validList.length > 0) {
          setSelectedId(
            validList[0]._id || validList[0].id || ""
          );
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <nav
      style={{
        boxSizing: "border-box",
        textAlign: "left",
        display: "flex",
        gap: "12px",
        marginBottom: "24px",
        padding: "14px 18px",
        borderRadius: "16px",
        backgroundColor: "#ffffff",
        border: "1px solid #e2e8f0",
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      {selectedId ? (
        <>
          <Link
            to={`/products/${selectedId}`}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Product Details
          </Link>

          <Link
            to={`/products/edit/${selectedId}`}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Edit Product
          </Link>
        </>
      ) : (
        <span className="text-sm text-slate-500">
          Loading products from API...
        </span>
      )}

      {products.slice(0, 5).map((product) => {
        const pid = product._id || product.id;

        if (!pid) return null;

        const isSelected = pid === selectedId;

        return (
          <Link
            key={pid}
            to={`/products/${pid}`}
            onClick={() => setSelectedId(pid)}
            className={`rounded-full border px-3 py-1.5 text-xs ${
              isSelected
                ? "border-sky-500 bg-sky-100"
                : "border-slate-300 bg-slate-50"
            }`}
          >
            {product.name || pid}
          </Link>
        );
      })}
    </nav>
  );
}

// Shared Layout
function AppLayout() {
  const [wishlistCount, setWishlistCount] = useState(0);

  const { isAuthenticated } = useAuth();
  const location = useLocation();

  const showProductsBar =
    location.pathname.startsWith("/products/");

  useEffect(() => {
    if (!isAuthenticated) {
      setWishlistCount(0);
      return;
    }

    const fetchWishlistCount = async () => {
      try {
        const response = await getWishlist();

        const products =
          response.data?.wishlist?.products || [];

        setWishlistCount(products.length);
      } catch (error) {
        console.error(
          "Failed to fetch wishlist count:",
          error
        );
      }
    };

    fetchWishlistCount();
  }, [isAuthenticated]);

  return (
    <MainLayout wishlistCount={wishlistCount}>

      {showProductsBar && <ProductsQuickBar />}

      <Outlet
        context={{
          onUpdateWishlistCount: setWishlistCount,
        }}
      />

    </MainLayout>
  );
}

// App Routes
function App() {
  return (
    <Routes>

      {/* Shared Layout: Navbar + Footer */}
      <Route element={<AppLayout />}>

        {/* Home Page */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Login Page */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route path="/profile" element={<Profile />} />
        
        {/* Public Product Pages */}
        <Route
          path="/products/:id"
          element={<ProductDetails />}
        />

        <Route
          path="/products/edit/:id"
          element={<EditProduct />}
        />

        {/* Protected Pages */}
        <Route element={<ProtectedRoutes />}>

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          <Route
            path="/wishlist"
            element={<Wishlist />}
          />

          <Route
            path="/order-success/:orderId"
            element={<OrderSuccess />}
          />

          <Route
            path="/orders/:orderId"
            element={<OrderTracking />}
          />

        </Route>

      </Route>

    </Routes>
  );
}

export default App;
