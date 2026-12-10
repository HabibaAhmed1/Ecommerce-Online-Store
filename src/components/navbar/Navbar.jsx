
import React from "react";
import logo from "../../assets/KodaLogo.png";

import { Link, NavLink } from "react-router-dom";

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

import { useAuth } from "../../context/AuthContext";

import "./navbar.css";

export default function Navbar({
  wishlistCount = 0,
  cartCount = 0,
}) {
  const { user, isAuthenticated, loading } = useAuth();

  const role = String(user?.role || "").toLowerCase();
  const isAdmin = role === "admin";

  // Get username from API
  const userName = user?.username || "My Account";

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
            <Link to="/shop" aria-label="Search">
              <IoSearchSharp />
            </Link>

            {/* Dark Mode */}
            <button type="button" aria-label="Dark mode">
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
          ) : isAuthenticated && user ? (
            isAdmin ? (
              <Link to="/admin" className="btn-admin">
                <FaUserShield />
                {userName}
              </Link>
            ) : (
              <Link to="/profile" className="btn-login">
                <FaUser />
                {userName}
              </Link>
            )
          ) : (
            <Link to="/login" className="btn-login">
              Login
            </Link>
          )}

        </div>
      </div>
    </nav>
  );
}
