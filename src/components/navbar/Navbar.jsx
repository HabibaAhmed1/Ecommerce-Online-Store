
import React, { useState } from "react";
import logo from "../../assets/KodaLogo.png";

import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  MdOutlineDarkMode,
  MdOutlineShoppingCart,
} from "react-icons/md";

import {
  FaRegHeart,
  FaUserShield,
  FaUser,
} from "react-icons/fa";

import { IoSearchSharp } from "react-icons/io5";
import { FiX } from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";
import "./navbar.css";

const pages = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "My Orders", path: "/orders" },
  { name: "Wishlist", path: "/wishlist" },
  { name: "Cart", path: "/cart" },
  { name: "Profile", path: "/profile" },
  { name: "Login", path: "/login" },
];

export default function Navbar({
  wishlistCount = 0,
  cartCount = 0,
}) {
  const { user, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  // Authentication
  const isLoggedIn = Boolean(isAuthenticated && user);

  // User role
  const role = String(
    user?.role?.name ||
    user?.role ||
    ""
  ).trim().toLowerCase();

  const isAdmin = isLoggedIn && role === "admin";

  // User name
  const userName =
    user?.username ||
    user?.name ||
    user?.fullName ||
    "My Account";

  // Search pages
  const filteredPages = pages.filter((page) =>
    page.name
      .toLowerCase()
      .includes(searchValue.trim().toLowerCase())
  );

  // Search submit
  const handleSearch = () => {
    const value = searchValue.trim();

    if (!value) return;

    const matchedPage = pages.find(
      (page) =>
        page.name.toLowerCase() === value.toLowerCase()
    );

    if (matchedPage) {
      navigate(matchedPage.path);
    } else {
      navigate(
        `/shop?search=${encodeURIComponent(value)}`
      );
    }

    setSearchOpen(false);
    setSearchValue("");
  };

  // Open suggested page
  const openPage = (path) => {
    navigate(path);
    setSearchOpen(false);
    setSearchValue("");
  };

  return (
    <nav className="nav">
      <div className="container">

        {/* Logo */}
        <Link to="/" className="img-koda">
          <img src={logo} alt="Koda Logo" />
        </Link>

        {/* Navigation */}
        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/shop">
            Shop
          </NavLink>

          <NavLink to="/orders">
            My Orders
          </NavLink>

          <NavLink to="/wishlist">
            Wishlist
          </NavLink>
        </div>

        {/* Actions */}
        <div className="end">
          <div className="icons">

            {/* Search */}
            <button
              type="button"
              aria-label="Open search"
              onClick={() =>
                setSearchOpen((prev) => !prev)
              }
            >
              {searchOpen ? <FiX /> : <IoSearchSharp />}
            </button>

            {/* Dark Mode */}
            <button
              type="button"
              aria-label="Dark mode"
            >
              <MdOutlineDarkMode />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="wishlist-icon"
              aria-label="Wishlist"
            >
              <FaRegHeart />

              {wishlistCount > 0 && (
                <span className="wishlist-count">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="wishlist-icon"
              aria-label="Shopping cart"
            >
              <MdOutlineShoppingCart />

              {cartCount > 0 && (
                <span className="wishlist-count">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Account */}
          {loading ? (
            <span className="btn-login">
              Loading...
            </span>
          ) : !isLoggedIn ? (
            <Link to="/login" className="btn-login">
              Sign In
            </Link>
          ) : isAdmin ? (
            <Link to="/admin" className="btn-admin">
              <FaUserShield />
              {userName}
            </Link>
          ) : (
            <Link to="/profile" className="btn-login">
              <FaUser />
              {userName}
            </Link>
          )}
        </div>
      </div>

      {/* Search Box */}
      {searchOpen && (
        <div className="navbar-search-box">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
          >
            <IoSearchSharp />

            <input
              type="text"
              autoFocus
              value={searchValue}
              onChange={(e) =>
                setSearchValue(e.target.value)
              }
              placeholder="Search pages or products..."
            />

            <button type="submit">
              Search
            </button>
          </form>

          {searchValue.trim() && (
            <div className="navbar-search-results">

              {filteredPages.length > 0 && (
                <>
                  <p className="search-heading">
                    Pages
                  </p>

                  {filteredPages.map((page) => (
                    <button
                      type="button"
                      key={page.path}
                      onClick={() => openPage(page.path)}
                    >
                      {page.name}
                    </button>
                  ))}
                </>
              )}

              <p className="search-heading">
                Products
              </p>

              <button
                type="button"
                onClick={handleSearch}
              >
                Search products for "{searchValue}"
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
