import React, { useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { NavLink, Link } from 'react-router-dom';
import {
  Search,
  Moon,
  Sun,
  Heart,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';

const Navbar = ({
  wishlistCount = 4,
  cartCount = 0,
  userName = 'admin',
}) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  // Controls search input visibility and value
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Styles for the four circular icon controls
  const iconButtonClass = isDark
    ? 'w-8 h-8 rounded-full border border-slate-700 !bg-black flex items-center justify-center !text-white hover:!bg-black active:!bg-black active:!text-[#aa3bff] focus:!bg-black [&_svg]:transition-colors transition-colors duration-200'
    : 'w-8 h-8 rounded-full border border-slate-200/80 !bg-gray-100 flex items-center justify-center text-[#334155] hover:!bg-white active:!bg-white hover:border-slate-300 hover:text-[#0F172A] transition-colors duration-200';

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'My Orders', path: '/orders' },
    { name: 'Wishlist', path: '/wishlist' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        isDark
          ? 'bg-slate-950 border-slate-800'
          : 'bg-white border-slate-200/60'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14 h-[72px] flex items-center justify-between gap-6">

        {/* 1. Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0 select-none"
        >
          <div className="flex flex-col leading-none">
            <span
              className={`text-[15px] font-black tracking-tight ${
                isDark ? 'text-white' : 'text-[#0F172A]'
              }`}
            >
              KODA
            </span>

            <span
              className={`text-[14px] font-extrabold tracking-tight mt-[1px] ${
                isDark ? 'text-white' : 'text-[#0F172A]'
              }`}
            >
              STORE
            </span>

            <span
              className={`text-[6px] font-bold tracking-[0.14em] uppercase mt-[1.5px] ${
                isDark ? 'text-slate-400' : 'text-[#334155]'
              }`}
            >
              ONLINE STORE
            </span>
          </div>
        </Link>

        {/* 2. Center Navigation */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden md:flex items-center border rounded-full p-1 shadow-[0_2px_8px_rgba(15,23,42,0.035)] transition-colors duration-200 ${
            isDark
              ? 'bg-slate-900 border-slate-700'
              : 'bg-white border-slate-200/80'
          }`}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `px-4 py-1.5 rounded-full text-[13px] transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#5238E8] to-[#462CD9] text-white font-semibold shadow-[0_2px_6px_rgba(70,44,217,0.28)]'
                    : isDark
                      ? 'text-slate-300 font-medium hover:text-[#c084fc]'
                      : 'text-[#475569] font-medium hover:text-[#c084fc]'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* 3. Action Icons and User Profile */}
        <div className="flex items-center gap-2 shrink-0">

          {/* Search */}
          <div className="flex items-center">
            {isSearchOpen ? (
              <div
                className={`w-44 h-10 px-4 rounded-full flex items-center gap-2 transition-all duration-300 ${
                  isDark
                    ? 'bg-slate-900'
                    : 'bg-gray-100'
                }`}
              >
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search"
                  autoFocus
                  className={`w-full min-w-0 px-1 bg-transparent border-0 outline-none ring-0 text-[12px] font-light placeholder:font-light ${
                    isDark
                      ? 'text-white placeholder:text-slate-500'
                      : 'text-slate-700 placeholder:text-slate-400'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery('');
                  }}
                  aria-label="Close Search"
                  title="Close Search"
                  className={`shrink-0 transition-colors ${
                    isDark
                      ? 'text-slate-400 hover:text-purple-400'
                      : 'text-slate-500 hover:text-purple-500'
                  }`}
                >
                  <X className="w-[15px] h-[15px]" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                aria-label="Open Search"
                title="Search"
                onClick={() => setIsSearchOpen(true)}
                className={iconButtonClass}
              >
                <Search className="w-[14px] h-[14px] stroke-[1.85]" />
              </button>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isDark ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={isDark ? 'Light Mode' : 'Dark Mode'}
            className={iconButtonClass}
          >
            {isDark ? (
              <Sun className="w-[14px] h-[14px] stroke-[1.85]" />
            ) : (
              <Moon className="w-[14px] h-[14px] stroke-[1.85]" />
            )}
          </button>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className={`relative ${iconButtonClass}`}
          >
            <Heart className="w-[14px] h-[14px] stroke-[1.85]" />

            {wishlistCount > 0 && (
              <span className="-top-1.5 -right-1.5 absolute min-w-[16px] h-[16px] px-1 rounded-full bg-gradient-to-r from-[#5238E8] to-[#462CD9] text-white text-[9.5px] font-bold leading-none flex items-center justify-center shadow-2xs">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Shopping Cart */}
          <Link
            to="/cart"
            aria-label="Shopping Cart"
            className={`relative ${iconButtonClass}`}
          >
            <ShoppingCart className="w-[14px] h-[14px] stroke-[1.85]" />

            {cartCount > 0 && (
              <span className="-top-1.5 -right-1.5 absolute min-w-[16px] h-[16px] px-1 rounded-full bg-gradient-to-r from-[#5238E8] to-[#462CD9] text-white text-[9.5px] font-bold leading-none flex items-center justify-center shadow-2xs">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User Profile */}
          <Link
            to="/profile"
            className={`h-8 px-3.5 rounded-full border flex items-center gap-1.5 text-[12.5px] font-medium transition-colors duration-200 ${
              isDark
                ? 'border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-500 hover:text-white'
                : 'border-slate-200/80 bg-white text-[#334155] hover:border-slate-300 hover:text-[#0F172A]'
            }`}
          >
            <User
              className={`w-[14px] h-[14px] stroke-[1.8] ${
                isDark ? 'text-slate-300' : 'text-[#475569]'
              }`}
            />
            <span>{userName}</span>
          </Link>

        </div>
      </div>
    </header>
  );
};

export default Navbar;
