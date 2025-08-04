import React from "react";
import { Routes, Route, useParams } from "react-router-dom";
import Home from "./Pages/Home";
import Navbar from "./components/Navbar";
import AllOrders from "./Pages/AllOrders";
import MyOrders from "./Pages/MyOrders";
import { useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Fotter from "./components/Fotter";
import Login from "./components/Login";
import { useAppContext } from "./Context/AppContext";
import ProductDetails from "./Pages/ProductDetails";
import ProductCategory from "./Pages/ProductCategory";
import Cart from "./Pages/Cart";
import AddAddress from "./Pages/AddAddress";
import Orders from "./Pages/Orders";
import SellerLogin from "./components/SellerLogin";
import SellerLayout from "./Pages/seller/SellerLayout";
import AddProduct from "./Pages/seller/AddProduct";
import ProductList from "./Pages/seller/ProductList";
import SellerOrders from "./Pages/seller/SellerOrders";
import Loading from "./components/Loading";

const App = () => {
  const isSellerPath = useLocation().pathname.includes("seller");
  const { showLoginForm, Seller } = useAppContext();

  return (
    <div className="w-full h-screen">
      <ToastContainer autoClose={1000} />
      {isSellerPath ? null : <Navbar />}
      {showLoginForm ? <Login /> : null}
      <div
        className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}
      >
        <Routes>
          <Route path={"/"} element={<Home />} />
          <Route path={"/products"} element={<AllOrders />} />
          <Route path={"/my-orders"} element={<MyOrders />} />
          <Route path={"/login"} element={<Login />} />
          <Route path={"/login"} element={<Login />} />
          <Route path={"/product/:id"} element={<ProductDetails />} />
          <Route path={"/products/:category"} element={<ProductCategory />} />
          <Route path={"/cart"} element={<Cart />} />
          <Route path={"/add-address"} element={<AddAddress />} />
          <Route path={"/loader"} element={<Loading />} />
          <Route path={"/orders"} element={<Orders />} />
          <Route path="/seller" element={!Seller ? <SellerLogin /> : <SellerLayout />}>
            <Route index element={<AddProduct />} />
            <Route path="product-list" element={<ProductList />} />
            <Route path="orders" element={<SellerOrders />} />
          </Route>
        </Routes>
      </div>
      {!isSellerPath && <Fotter />}
    </div>
  );
};

export default App;

// 5:02
