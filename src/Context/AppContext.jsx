import { createContext, useContext, useEffect, useState } from "react";
import { dummyProducts } from "../assets/greencart_assets/assets";
import { toast } from "react-toastify";
import axios from "axios";

// Create context
export const AppContext = createContext();

// Provider
export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY;

  // Axios defaults
  axios.defaults.withCredentials = true;
  axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

  // State
  const [User, setUser] = useState(null);
  const [showLoginForm, setshowLoginForm] = useState(false);
  const [Products, setProducts] = useState([]);
  const [cartItem, setcartItem] = useState({});
  const [searchQuery, setsearchQuery] = useState("");
  const [Seller, setSeller] = useState(false);
  const [token, settoken] = useState("");

  // Fetch user
  const fetchUser = async () => {
    try {
      const tokenFromStorage = localStorage.getItem("token");
      if (!tokenFromStorage) return;

      settoken(tokenFromStorage);

      const { data } = await axios.post(
        "/api/user/auth",
        {},
        {
          headers: { token: tokenFromStorage },
        }
      );

      if (data.success) {
        setUser(data.user);
        setcartItem(data.user.cartItems || {});
        toast.success("User Logged In");
      } else {
        toast.error(data.message || "User auth failed");
      }
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.message || "User auth failed");
    }
  };

  // Fetch seller
  const fetchSeller = async () => {
    try {
      const { data } = await axios.get("/api/seller/is-auth");
      setSeller(data.success);
    } catch (error) {
      setSeller(false);
    }
  };

  // Fetch products
  const fetchAllProducts = async () => {
    try {
      const { data } = await axios.get("/api/product/list");
      if (data.success) {
        setProducts(data.products);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Product fetch error");
    }
  };

  // Add to cart
  const addToCart = (itemId) => {
    const cartData = { ...cartItem };
    cartData[itemId] = (cartData[itemId] || 0) + 1;
    setcartItem(cartData);
    toast.success("Added to Cart");
  };

  // Update cart item quantity
  const updateCartItems = (itemId, quantity) => {
    const cartData = { ...cartItem };
    cartData[itemId] = quantity;
    setcartItem(cartData);
    toast.success("Cart Updated");
  };

  // Remove from cart
  const removeFromCart = (itemId) => {
    const cartData = { ...cartItem };
    if (cartData[itemId]) {
      cartData[itemId] -= 1;
      if (cartData[itemId] <= 0) delete cartData[itemId];
    }
    setcartItem(cartData);
    toast.success("Removed from Cart");
  };

  // Cart count
  const getCartCount = () => {
    return Object.values(cartItem).reduce((acc, qty) => acc + qty, 0);
  };

  // Cart total
  const getCartTotal = () => {
    let totalAmount = 0;
    for (const productId in cartItem) {
      const product = Products.find((item) => item._id === productId);
      const price = product?.offerPrice;
      if (price) {
        totalAmount += price * cartItem[productId];
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  };

  // Update cart in DB when cartItem changes
  useEffect(() => {
    const updateCart = async () => {
      try {
        const tokenFromStorage = localStorage.getItem("token");
        if (!tokenFromStorage) return;

        const { data } = await axios.post(
          "/api/cart/update",
          {
            cartItems: cartItem,
          },
          {
            headers: { token: tokenFromStorage },
          }
        );

        if (!data.success) {
          toast.error("Cart not updated");
        }
      } catch (error) {
        toast.error(error.message || "Cart update failed");
      }
    };

    if (User) {
      updateCart();
    }
  }, [cartItem]);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (!token && storedToken) {
      settoken(storedToken);
    }
  }, []);

  // Fetch on mount
  useEffect(() => {
    fetchUser();
    fetchSeller();
    fetchAllProducts();
  }, []);

  // Context value
  const value = {
    User,
    setUser,
    token,
    settoken,
    Seller,
    setSeller,
    showLoginForm,
    setshowLoginForm,
    Products,
    setProducts,
    currency,
    cartItem,
    setcartItem,
    addToCart,
    updateCartItems,
    removeFromCart,
    searchQuery,
    setsearchQuery,
    getCartCount,
    getCartTotal,
    fetchAllProducts,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Hook
export const useAppContext = () => useContext(AppContext);
