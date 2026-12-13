
import { useEffect, useState, useCallback } from "react";
import {
  Routes,
  Route,
  Link,
  Outlet,
} from "react-router-dom";

import { useAuth } from "./context/AuthContext";

import { getWishlist } from "./api/wishlist.api";
import { getCart } from "./api/cart.api";

// Pages
import Home from "./pages/home/Home";
import Login from "./pages/auth/login/Login";
import Register from "./pages/auth/register/Register";
import VerifyOTP from "./pages/auth/verify-otp/VerifyOTP";
import Profile from "./pages/profile/Profile";
import ProductDetails from "./pages/productDetails/ProductDetails";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Wishlist from "./pages/Wishlist";
import Shop from "./pages/shop/Shop";
import MyOrders from "./pages/orders/MyOrders";
import OrderTracking from "./pages/orders/OrderTracking";
import Cart from "./pages/cart/Cart";

// Layout & Routes
import MainLayout from "./components/layout/MainLayout";
import ProtectedRoutes from "./components/ProtectedRoutes";

import "./App.css";
import "./styles/checkout.css";

// 404 Page
function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <h1 className="mb-4 text-5xl font-bold">404</h1>

      <p className="mb-6 text-lg">
        Sorry, this page could not be found.
      </p>

      <Link
        to="/"
        className="rounded-lg bg-purple-600 px-6 py-3 text-white transition hover:bg-purple-700"
      >
        Back to Home
      </Link>
    </div>
  );
}

// Main Layout
function AppLayout() {
  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  const { isAuthenticated } = useAuth();

  // Fetch cart count
  const fetchCartCount = useCallback(async () => {
    if (!isAuthenticated) {
      setCartCount(0);
      return;
    }

    try {
      const response = await getCart();
      const cart = response.data;

      const items = Array.isArray(cart?.items)
        ? cart.items
        : [];

      const count =
        cart?.itemCount ??
        items.reduce(
          (total, item) =>
            total + Number(item.quantity || 0),
          0
        );

      setCartCount(Number(count) || 0);
    } catch (error) {
      console.error("Failed to fetch cart count:", error);
    }
  }, [isAuthenticated]);

  // Fetch wishlist count
  const fetchWishlistCount = useCallback(async () => {
    if (!isAuthenticated) {
      setWishlistCount(0);
      return;
    }

    try {
      const response = await getWishlist();

      const products =
        response.data?.wishlist?.products ||
        response.data?.data?.wishlist?.products ||
        [];

      setWishlistCount(
        Array.isArray(products) ? products.length : 0
      );
    } catch (error) {
      console.error("Failed to fetch wishlist count:", error);
    }
  }, [isAuthenticated]);

  // Initial counts and authentication changes
  useEffect(() => {
    fetchCartCount();
    fetchWishlistCount();
  }, [fetchCartCount, fetchWishlistCount]);

  return (
    <MainLayout
      wishlistCount={wishlistCount}
      cartCount={cartCount}
    >
      <Outlet
        context={{
          onUpdateWishlistCount: fetchWishlistCount,
          onUpdateCartCount: fetchCartCount,
        }}
      />
    </MainLayout>
  );
}

// App
function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route
          path="/products/:id"
          element={<ProductDetails />}
        />

        {/* Protected Routes */}
        <Route element={<ProtectedRoutes />}>

          <Route path="/profile" element={<Profile />} />

          <Route path="/cart" element={<Cart />} />

          <Route path="/orders" element={<MyOrders />} />

          <Route
            path="/orders/:orderId"
            element={<OrderTracking />}
          />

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

        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Route>
    </Routes>
  );
}

export default App;
