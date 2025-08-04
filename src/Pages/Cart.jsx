import React, { useEffect } from "react";
import { useAppContext } from "../Context/AppContext";
import { assets, dummyAddress } from "../assets/greencart_assets/assets";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
const Cart = () => {
  const {
    cartItem,
    Products,
    getCartCount,
    getCartTotal,
    updateCartItems,
    removeFromCart,
    currency,
    token,
    User,
    setcartItem,
  } = useAppContext();
  const [showAddress, setShowAddress] = React.useState(false);
  const [addresses, setaddresses] = useState([]);
  const [SelectedAddress, setSelectedAddress] = useState(null);
  const [showPaymentMethod, setShowPaymentMethod] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [cartProducts, setcartProducts] = useState([]);


  const navigate = useNavigate();

  const subtotal = getCartTotal();
  const totalAmount = (subtotal + subtotal * 0.02).toFixed(2);

  const getCartProducts = () => {
    let tempArray = [];
    for (const key in cartItem) {
      const product = Products.find((item) => item._id === key);
      if (product) {
        product.quantity = cartItem[key];
        tempArray.push(product);
      }
    }
    setcartProducts(tempArray);
  };

  const getUserAddress = async () => {
    try {
      const { data } = await axios.post(
        "/api/address/get",
        {},
        {
          headers: { token },
        }
      );
      if (data.success) {
        setaddresses(data.addresses);
        if (data.addresses.length > 0) {
          setSelectedAddress(data.addresses[0]);
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const placceOrder = async () => {
    try {
      if (!SelectedAddress) {
        return toast.error("Please select an Address");
      }

      // cod Order
      if (paymentMethod === "COD") {
        const { data } = await axios.post(
          "/api/order/cod",
          {
            userId: User._id,
            items: cartProducts.map((item) => ({
              product: item._id,
              quantity: item.quantity,
            })),
            address: SelectedAddress._id,
          },
          { headers: { token } }
        );
        if (data.success) {
          toast.success(data.message);
          setcartItem({});
          navigate("/orders");
        } else {
          toast.error(data.message);
        }
      } else {
        //Stripe place order
         const { data } = await axios.post(
          "/api/order/stripe",
          {
            userId: User._id,
            items: cartProducts.map((item) => ({
              product: item._id,
              quantity: item.quantity,
            })),
            address: SelectedAddress._id,
          },
          { headers: { token } }
        );
        if (data.success) {
          window.location.replace(data.url)
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (Products.length > 0 && cartItem) {
      getCartProducts();
    }
  }, [cartItem, Products]);

  useEffect(() => {
    if (User) {
      getUserAddress();
    }
  }, [User]);

  return cartProducts.length === 0 ? (
    <div className="flex flex-col justify-center items-center h-screen text-center px-4">
      <img
        src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
        alt="Empty Cart"
        className="w-32 h-32 mb-6 opacity-70"
      />
      <h1 className="text-3xl font-bold text-gray-700 mb-2">
        Your Cart is Empty
      </h1>
      <p className="text-gray-500 mb-6">
        Looks like you haven’t added anything to your cart yet.
      </p>
    </div>
  ) : (
    <div className="flex flex-col md:flex-row py-10 w-full px-6">
      <div className="flex-1 max-w-4xl">
        <h1 className="text-3xl font-medium mb-6">
          Shopping Cart{" "}
          <span className="text-sm text-primary">{getCartCount()} Items</span>
        </h1>

        <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
          <p className="text-left">Product Details</p>
          <p className="text-center">Subtotal</p>
          <p className="text-center">Action</p>
        </div>

        {cartProducts.map((product, index) => (
          <div
            key={index}
            className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3"
          >
            <div className="flex items-center md:gap-6 gap-3">
              <div
                onClick={() => navigate(`/product/${product._id}`)}
                className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded overflow-hidden"
              >
                <img
                  className="max-w-full h-full object-cover"
                  src={product.images[0]}
                  alt={product.name}
                />
              </div>
              <div>
                <p className="hidden md:block font-semibold">{product.name}</p>
                <div className="font-normal text-gray-500/70">
                  <div className="flex items-center">
                    <p>Qty:</p>
                    <select
                      value={cartItem[product._id]}
                      onChange={(e) => {
                        updateCartItems(product._id, Number(e.target.value));
                      }}
                      className="outline-none"
                    >
                      {Array(
                        cartItem[product._id] > 9 ? cartItem[product._id] : 10
                      )
                        .fill("")
                        .map((_, index) => (
                          <option key={index} value={index + 1}>
                            {index + 1}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-center">
              {currency}
              {product.offerPrice * product.quantity}
            </p>
            <button
              onClick={() => removeFromCart(product._id)}
              className="cursor-pointer mx-auto"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="m12.5 7.5-5 5m0-5 5 5m5.833-2.5a8.333 8.333 0 1 1-16.667 0 8.333 8.333 0 0 1 16.667 0"
                  stroke="#FF532E"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        ))}

        <button
          onClick={() => navigate("/products")}
          className="group cursor-pointer flex items-center mt-8 gap-2 text-primary font-medium"
        >
          <img src={assets.arrow_right_icon_colored} />
          Continue Shopping
        </button>
      </div>

      <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
        <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
        <hr className="border-gray-300 my-5" />

        <div className="mb-6">
          <p className="text-sm font-medium uppercase">Delivery Address</p>
          <div className="relative flex justify-between items-start mt-2">
            <p className="text-gray-500 text-sm leading-relaxed">
              {SelectedAddress
                ? `${SelectedAddress.firstName} ${SelectedAddress.lastName}, ${SelectedAddress.address}, ${SelectedAddress.city}, ${SelectedAddress.state}, ${SelectedAddress.zipcode}, ${SelectedAddress.country} - ${SelectedAddress.phone}`
                : "No address found"}
            </p>

            <button
              onClick={() => setShowAddress(!showAddress)}
              className="text-primary hover:underline cursor-pointer"
            >
              Change
            </button>
            {showAddress && (
              <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full">
                {addresses.map((address, index) => (
                  <p
                    key={index}
                    onClick={() => {
                      setShowAddress(false);
                      setSelectedAddress(address);
                    }}
                    className="text-gray-500 p-2 hover:bg-gray-100"
                  >
                    {address.firstName} {address.lastName}, {address.street},{" "}
                    {address.city}, {address.state}, {address.zipcode},{" "}
                    {address.country} - {address.phone}
                  </p>
                ))}
                <p
                  onClick={() => {
                    setShowAddress(false);
                    navigate("/add-address");
                  }}
                  className="text-primary text-center cursor-pointer p-2 hover:bg-primary/10"
                >
                  Add address
                </p>
              </div>
            )}
          </div>

          <p className="text-sm font-medium uppercase mt-6">Payment Method</p>

          <select
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none"
          >
            <option value="COD">Cash On Delivery</option>
            <option value="Online">Online Payment</option>
          </select>
        </div>

        <hr className="border-gray-300" />

        <div className="text-gray-500 mt-4 space-y-2">
          <p className="flex justify-between">
            <span>Price</span>
            <span>
              {currency}
              {getCartTotal()}
            </span>
          </p>
          <p className="flex justify-between">
            <span>Shipping Fee</span>
            <span className="text-green-600">Free</span>
          </p>
          <p className="flex justify-between">
            <span>Tax (2%)</span>
            <span>
              {currency}
              {(getCartTotal() * 0.02).toFixed(2)}
            </span>
          </p>
          <p className="flex justify-between text-lg font-medium mt-3">
            <span>Total Amount:</span>
            <span>
              {currency}
              {totalAmount}
            </span>
          </p>
        </div>

        <button
          onClick={placceOrder}
          className="w-full py-3 mt-6 cursor-pointer bg-primary text-white font-medium hover:bg-indigo-600 transition"
        >
          {paymentMethod === "COD" ? "Place Order" : "Proceed to Checkout"}
        </button>
      </div>
    </div>
  );
};

export default Cart;
