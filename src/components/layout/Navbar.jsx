import { useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import { useAuth } from "../../context/AuthContext";

import { NavLink, Link } from "react-router-dom";

import {
  Search,
  Moon,
  Sun,
  Heart,
  ShoppingCart,
  User,
  X,
  Menu,
} from "lucide-react";

const Navbar = ({
  wishlistCount = 0,
  cartCount = 0,
}) => {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();

  const isDark = theme === "dark";

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const userName = isAuthenticated
    ? user?.username ||
      user?.name ||
      user?.email?.split("@")[0] ||
      "Account"
    : "Login";

  const iconButtonClass = isDark
    ? "w-10 h-10 rounded-full border border-slate-700 bg-black flex items-center justify-center text-white hover:bg-slate-800 transition-colors"
    : "w-10 h-10 rounded-full border border-slate-200 bg-gray-50 flex items-center justify-center text-[#334155] hover:bg-gray-100 transition-colors";

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "My Orders", path: "/orders" },
    { name: "Wishlist", path: "/wishlist" },
  ];

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        isDark
          ? "bg-slate-950 border-slate-800"
          : "bg-white border-slate-200/60"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-14 h-[72px] flex items-center justify-between gap-4">

        {/* Logo */}
        <Link
          to="/"
          className="flex flex-col shrink-0 select-none leading-none"
        >
          <span
            className={`text-[15px] font-black ${
              isDark ? "text-white" : "text-[#0F172A]"
            }`}
          >
            KODA
          </span>

          <span
            className={`text-[14px] font-extrabold mt-[1px] ${
              isDark ? "text-white" : "text-[#0F172A]"
            }`}
          >
            STORE
          </span>

          <span
            className={`text-[6px] font-bold tracking-[0.14em] uppercase mt-[1.5px] ${
              isDark ? "text-slate-400" : "text-[#334155]"
            }`}
          >
            ONLINE STORE
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className={`hidden md:flex items-center border rounded-full p-1 ${
            isDark
              ? "bg-slate-900 border-slate-700"
              : "bg-white border-slate-200/80"
          }`}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `px-4 py-1.5 rounded-full text-[13px] transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[#5238E8] to-[#462CD9] text-white font-semibold"
                    : isDark
                      ? "text-slate-300 hover:text-purple-400"
                      : "text-slate-600 hover:text-purple-500"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2 shrink-0">

          {/* Search */}
          {isSearchOpen ? (
            <div
              className={`w-44 h-10 px-4 rounded-full flex items-center gap-2 ${
                isDark ? "bg-slate-900" : "bg-gray-100"
              }`}
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                autoFocus
                className="w-full min-w-0 bg-transparent outline-none text-xs"
              />

              <button
                type="button"
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery("");
                }}
              >
                <X size={15} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className={iconButtonClass}
              aria-label="Search"
            >
              <Search size={16} />
            </button>
          )}

          {/* Theme */}
          <button
            type="button"
            onClick={toggleTheme}
            className={iconButtonClass}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className={`relative ${iconButtonClass}`}
            aria-label="Wishlist"
          >
            <Heart size={16} />

            {wishlistCount > 0 && (
              <span
                style={{ color: "#ffffff" }}
                className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-[#5238E8] !text-white text-[9px] flex items-center justify-center"
              >
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className={`relative ${iconButtonClass}`}
            aria-label="Shopping Cart"
          >
            <ShoppingCart size={16} />

            {cartCount > 0 && (
              <span
                style={{ color: "#ffffff" }}
                className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-[#5238E8] !text-white text-[9px] flex items-center justify-center"
              >
                {cartCount}
              </span>
            )}
          </Link>

          {/* User */}
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link
                to="/profile"
                className={`h-10 px-3 rounded-full border flex items-center gap-1.5 text-xs ${
                  isDark
                    ? "border-slate-700 bg-slate-900 text-slate-200"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                <User size={15} />

                <span className="max-w-24 truncate">
                  {userName}
                </span>
              </Link>

              <button
                type="button"
                onClick={logout}
                className="text-xs font-medium text-rose-500 hover:text-rose-600"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="h-10 px-3 rounded-full bg-[#5238E8] text-white flex items-center gap-1.5 text-xs"
            >
              <User size={15} />
              Login
            </Link>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">

          {/* Mobile Cart */}
          <Link
            to="/cart"
            className={`relative ${iconButtonClass}`}
            aria-label="Shopping Cart"
          >
            <ShoppingCart size={19} />

            {cartCount > 0 && (
              <span
                style={{ color: "#ffffff" }}
                className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-[#5238E8] !text-white text-[9px] flex items-center justify-center"
              >
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() =>
              setIsMobileMenuOpen((prev) => !prev)
            }
            className={iconButtonClass}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div
          className={`md:hidden border-t shadow-lg ${
            isDark
              ? "bg-slate-950 border-slate-800"
              : "bg-white border-slate-200"
          }`}
        >
          <nav className="flex flex-col p-4 gap-2">

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#5238E8] text-white"
                      : isDark
                        ? "text-slate-200 hover:bg-slate-800"
                        : "text-slate-700 hover:bg-gray-100"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <div
              className={`my-2 border-t ${
                isDark ? "border-slate-800" : "border-slate-200"
              }`}
            />

            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  onClick={closeMobileMenu}
                  className={`px-4 py-3 rounded-xl flex items-center gap-2 text-sm ${
                    isDark
                      ? "text-slate-200 hover:bg-slate-800"
                      : "text-slate-700 hover:bg-gray-100"
                  }`}
                >
                  <User size={17} />
                  {userName}
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    logout();
                    closeMobileMenu();
                  }}
                  className="px-4 py-3 rounded-xl text-left text-sm text-rose-500 hover:bg-rose-50/10"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={closeMobileMenu}
                className="px-4 py-3 rounded-xl bg-[#5238E8] text-white text-sm text-center"
              >
                Login
              </Link>
            )}

            {/* Mobile Theme */}
            <button
              type="button"
              onClick={toggleTheme}
              className={`px-4 py-3 rounded-xl flex items-center gap-2 text-sm ${
                isDark
                  ? "text-slate-200 hover:bg-slate-800"
                  : "text-slate-700 hover:bg-gray-100"
              }`}
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
              {isDark ? "Light Mode" : "Dark Mode"}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;