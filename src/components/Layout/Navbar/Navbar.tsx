import { useState, useContext } from "react";
import { UserContext } from "../../../Context/User.context";
import { NavLink, Link, useNavigate } from "react-router-dom";
import logo from "../../../assets/images/logo.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { CartContext } from "../../../Context/Cart.context";
import { WishlistContext } from "../../../Context/Whishlist.context";
import {
  faCartShopping,
  faSearch,
  faBars,
  faXmark,
  faHeart,
  faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const userContext = useContext(UserContext);
  const navigate = useNavigate();

  const cartContext = useContext(CartContext);
  const wishlistContext = useContext(WishlistContext);

  const cartCount =
    cartContext?.cartInfo?.products?.reduce(
      (sum, item) => sum + item.count,
      0,
    ) || 0;

  const handleLogout = () => {
    localStorage.removeItem("token");
    userContext?.setToken?.(null);

    toast.success("Logged out");

    navigate("/login", { replace: true });
  };

  const isLoggedIn = !!userContext?.token;
  if (!wishlistContext) return null;
  const { wishlist } = wishlistContext;
  const wishListCount = wishlist.length;

  return (
    <nav className="bg-green-700 shadow-md px-6 py-4 relative z-10">
      <div className="container mx-auto flex items-center justify-between ">
        <Link to="/">
          <img src={logo} alt="logo" className="w-20 object-contain" />
        </Link>

        {isLoggedIn && (
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Search products..."
              className="w-75 px-4 py-1 rounded-lg outline-none bg-white text-black"
            />
            <FontAwesomeIcon
              icon={faSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
        )}

        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <FontAwesomeIcon icon={isMobileMenuOpen ? faXmark : faBars} />
        </button>

        <div
          className={`absolute md:static top-full left-0 w-full md:w-auto bg-green-700 md:bg-transparent flex flex-col md:flex-row items-center gap-6 font-medium text-white p-6 md:p-0 z-50 transition-all duration-300 ${
            isMobileMenuOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible md:opacity-100 md:visible"
          }`}
        >
          {isLoggedIn && (
            <>
              <NavLink
                to="/home"
                className={({ isActive }) =>
                  isActive ? "text-gray-300 font-semibold" : "text-white"
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  isActive ? "text-gray-300 font-semibold" : "text-white"
                }
              >
                Products
              </NavLink>

              <NavLink
                to="/wishlist"
                className={({ isActive }) =>
                  isActive
                    ? "text-gray-300 font-semibold relative"
                    : "text-white relative"
                }
              >
                <FontAwesomeIcon icon={faHeart} />
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {wishListCount}
                </span>
              </NavLink>

              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  isActive
                    ? "text-gray-300 font-semibold relative"
                    : "text-white relative"
                }
              >
                <FontAwesomeIcon icon={faCartShopping} />
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              </NavLink>
            </>
          )}

          {!isLoggedIn ? (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? "text-gray-300 font-semibold" : "text-white"
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  isActive ? "text-gray-300 font-semibold" : "text-white"
                }
              >
                Register
              </NavLink>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="text-white hover:text-red-500 font-semibold transition text-lg cursor-pointer"
            >
              <FontAwesomeIcon icon={faRightFromBracket} />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
