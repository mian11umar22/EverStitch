import { useState, useContext, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiUser, FiShoppingBag, FiLogOut } from "react-icons/fi";
import { CartContext } from "./CartContext/CartContext";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { totalItems } = useContext(CartContext);
  const navigate = useNavigate();

  const navItem = "px-3 py-2 rounded-md text-sm font-medium transition-colors";
  const navActive = "text-orange-600";
  const navInactive = "text-gray-800 hover:text-orange-600";

  const closeMenu = () => setOpen(false);

  // ✅ Check if user is logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  // ✅ Logout logic
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setIsLoggedIn(false);
    navigate("/login"); // redirect to login page
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Logo */}
          <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
            <span className="text-2xl tracking-wide font-extrabold text-gray-900">
              EVERSTITCH<span className="text-orange-500">.</span>
            </span>
          </Link>

          {/* Center: Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2">
            <NavLink
              to="/"
              onClick={closeMenu}
              className={({ isActive }) =>
                `${navItem} ${isActive ? navActive : navInactive}`
              }
              end
            >
              HOME
            </NavLink>
            <NavLink
              to="/collection"
              onClick={closeMenu}
              className={({ isActive }) =>
                `${navItem} ${isActive ? navActive : navInactive}`
              }
            >
              COLLECTION
            </NavLink>
            <NavLink
              to="/about"
              onClick={closeMenu}
              className={({ isActive }) =>
                `${navItem} ${isActive ? navActive : navInactive}`
              }
            >
              ABOUT
            </NavLink>
          </nav>

          {/* Right: Icons */}
          <div className="flex items-center gap-4">
            {!isLoggedIn ? (
              <Link
                to="/login"
                className="text-gray-700 hover:text-orange-600 transition"
                aria-label="Account"
                onClick={closeMenu}
              >
                <FiUser className="h-5 w-5" />
              </Link>
            ) : (
              <button
                onClick={handleLogout}
                className="text-gray-700 hover:text-red-600 transition"
                aria-label="Logout"
              >
                <FiLogOut className="h-5 w-5" />
              </button>
            )}

            <Link
              to="/cart"
              className="relative text-gray-700 hover:text-orange-600 transition"
              aria-label="Cart"
              onClick={closeMenu}
            >
              <FiShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-orange-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-orange-600"
              aria-label="Toggle menu"
              onClick={() => setOpen((s) => !s)}
            >
              {open ? (
                <FiX className="h-6 w-6" />
              ) : (
                <FiMenu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {open && (
          <nav className="md:hidden pb-3 animate-in fade-in slide-in-from-top-1">
            <ul className="mt-2 space-y-1">
              <li>
                <NavLink
                  to="/"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block ${navItem} ${isActive ? navActive : navInactive}`
                  }
                  end
                >
                  HOME
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/collection"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block ${navItem} ${isActive ? navActive : navInactive}`
                  }
                >
                  COLLECTION
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block ${navItem} ${isActive ? navActive : navInactive}`
                  }
                >
                  ABOUT
                </NavLink>
              </li>

              {isLoggedIn && (
                <li>
                  <button
                    onClick={() => {
                      handleLogout();
                      closeMenu();
                    }}
                    className="block w-full text-left px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md"
                  >
                    Logout
                  </button>
                </li>
              )}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
