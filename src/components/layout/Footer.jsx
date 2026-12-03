import { Link } from 'react-router-dom';
import { Zap, Globe, Heart } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';

const Footer = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  // Shared styles for social media buttons.
  const socialButtonClass = `
    w-7 h-7 rounded-full border flex items-center justify-center
    transition-colors duration-200
    ${
      isDark
        ? 'bg-slate-900 border-slate-700 text-slate-400 hover:border-[#5238E8] hover:text-[#aa3bff]'
        : 'bg-white border-slate-200/90 text-slate-500 hover:border-[#5238E8] hover:text-[#5238E8]'
    }
  `;

  return (
    <footer
      className={`w-full border-t transition-colors duration-300 ${
        isDark
          ? 'bg-slate-950 border-slate-800'
          : 'bg-white border-slate-200/75'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-14 pt-9 pb-6">

        {/* Top Section: Three Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8">

          {/* Brand Information */}
          <div className="md:col-span-6">
            <Link to="/" className="inline-flex items-center gap-1.5">
              <Zap className="w-[15px] h-[15px] text-[#5238E8] stroke-[2.1]" />

              <span className="text-[15px] font-bold tracking-tight text-[#5238E8]">
                Koda Store
              </span>
            </Link>

            <p
              className={`mt-2 text-[12px] leading-[1.6] max-w-[235px] ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              Shop the future, delivered today. Premium products at the best
              prices with fast delivery across Egypt.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3">
            <h3
              className={`text-[12.5px] font-bold mb-2.5 ${
                isDark ? 'text-slate-100' : 'text-slate-800'
              }`}
            >
              Quick Links
            </h3>

            <ul
              className={`space-y-1.5 text-[12px] ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              <li>
                <Link
                  to="/shop"
                  className="hover:text-[#5238E8] transition-colors"
                >
                  Shop
                </Link>
              </li>

              <li>
                <Link
                  to="/orders"
                  className="hover:text-[#5238E8] transition-colors"
                >
                  My Orders
                </Link>
              </li>

              <li>
                <Link
                  to="/wishlist"
                  className="hover:text-[#5238E8] transition-colors"
                >
                  Wishlist
                </Link>
              </li>

              <li>
                <Link
                  to="/profile"
                  className="hover:text-[#5238E8] transition-colors"
                >
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media Links */}
          <div className="md:col-span-3">
            <h3
              className={`text-[12.5px] font-bold mb-2.5 ${
                isDark ? 'text-slate-100' : 'text-slate-800'
              }`}
            >
              Follow Us
            </h3>

            <div className="flex items-center gap-2">
              <a
                href="#website"
                aria-label="Website"
                className={socialButtonClass}
              >
                <Globe className="w-[13px] h-[13px] stroke-[1.75]" />
              </a>

              <a
                href="#instagram"
                aria-label="Instagram"
                className={socialButtonClass}
              >
                <FaInstagram className="w-[13px] h-[13px]" />
              </a>

              <a
                href="#favorites"
                aria-label="Favorites"
                className={socialButtonClass}
              >
                <Heart className="w-[13px] h-[13px] stroke-[1.75]" />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright Section */}
        <div
          className={`border-t pt-5 text-center ${
            isDark ? 'border-slate-800' : 'border-slate-100'
          }`}
        >
          <p
            className={`text-[11px] ${
              isDark ? 'text-slate-500' : 'text-slate-400'
            }`}
          >
            © {new Date().getFullYear()} Koda Store. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
