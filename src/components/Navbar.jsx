import React, { useEffect } from "react";
import { assets } from "../assets/greencart_assets/assets";
import { NavLink, useNavigate } from "react-router-dom";
import { useAppContext } from "../Context/AppContext.jsx";
import axios from "axios";
import { toast } from "react-toastify";

const Navbar = () => {
  const [open, setOpen] = React.useState(false);
  const {
    User,
    setUser,
    setshowLoginForm,
    searchQuery,
    setsearchQuery,
    getCartCount,
    settoken
  } = useAppContext();
  const navigate = useNavigate();

const logout = () => {
  try {
    localStorage.removeItem("token"); // Remove token from localStorage
    setUser(null);                    // Clear user state
    toast.success("Logged out successfully");
    navigate("/");                    // Redirect to home or login
    settoken("");
  } catch (error) {
    toast.error("Logout failed");
  }
};


  useEffect(() => {
    if (searchQuery.length > 0) {
      navigate("/products");
    }
  }, [searchQuery]);

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">
      <NavLink to={"/"} href="https://prebuiltui.com">
        <img src={assets.logo} alt="" />
      </NavLink>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/products"}>All Products</NavLink>
        <NavLink to={"/"}>Contact</NavLink>

        <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
          <input
            onChange={(e) => setsearchQuery(e.target.value)}
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            type="text"
            placeholder="Search products"
          />
          <img src={assets.search_icon} alt="" className="w-5" />
        </div>

        <div
          onClick={() => navigate("/cart")}
          className="relative cursor-pointer"
        >
          <img src={assets.cart_icon} alt="cart-icon" className="w-5" />
          <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full">
            {getCartCount()}
          </button>
        </div>
        {!User ? (
          <button
            onClick={() => setshowLoginForm(true)}
            className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition text-white rounded-full"
          >
            Login
          </button>
        ) : (
          <div className="relative group inline-block">
            <img
              src={assets.profile_icon}
              alt="Profile"
              className="w-10 h-10 rounded-full cursor-pointer"
            />

            <ul className="absolute right-0 mt-0 w-40 bg-white border border-gray-200 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 z-50">
              <li
                onClick={() => navigate("/orders")}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              >
                My Orders
              </li>
              <li
                onClick={() => logout()}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              >
                Logout
              </li>
            </ul>
          </div>
        )}
      </div>
      <div className="flex items-center gap-4 sm:hidden">
        <div className="relative cursor-pointer sm:hidden">
          <img src={assets.cart_icon} alt="cart-icon" className="w-5" />
          <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full">
            {getCartCount()}
          </button>
        </div>
        <button
          onClick={() => (open ? setOpen(false) : setOpen(true))}
          aria-label="Menu"
          className="sm:hidden"
        >
          {/* Menu Icon SVG */}
          <img src={assets.menu_icon} alt="" />
        </button>
      </div>

      {/* Mobile Menu */}

      <div
        className={`${open ? "flex" : "hidden"} absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden z-30`}
      >
        <NavLink onClick={() => setOpen(false)} to={"/"}>
          Home
        </NavLink>
        <NavLink onClick={() => setOpen(false)} to={"/products"}>
          All Products
        </NavLink>
        {User && (
          <NavLink onClick={() => setOpen(false)} to={"/my-orders"}>
            My orders
          </NavLink>
        )}
        <NavLink onClick={() => setOpen(false)} to={"/"}>
          Contact
        </NavLink>
        {!User ? (
          <button
            onClick={() => setshowLoginForm(true)}
            className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm"
          >
            Login
          </button>
        ) : (
          <button className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
