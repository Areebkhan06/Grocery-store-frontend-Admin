import React from "react";
import { assets } from "../assets/greencart_assets/assets";
import { useAppContext } from "../Context/AppContext";
import {NavLink, useNavigate} from "react-router-dom"
const ProductCart = ({ Products }) => {
  const { currency, addToCart, removeFromCart, cartItem } = useAppContext();
  const navigate = useNavigate();

  return (
    Products && (
      <div  className="bg-white border border-gray-300 rounded-md p-3 md:p-4 w-full max-w-[180px] sm:max-w-[200px] lg:max-w-[220px]">
        <div onClick={() => navigate(`/product/${Products._id}`)} className="group cursor-pointer flex items-center justify-center aspect-square overflow-hidden">
          <img
            className="object-contain group-hover:scale-105 transition-transform duration-300 w-4/5"
            src={Products.images[0]}
            alt={Products.name}
          />
        </div>

        <div className="mt-3 text-gray-500 text-xs sm:text-sm">
          <p>{Products.category}</p>

          <p className="text-gray-800 font-semibold text-sm sm:text-base truncate">
            {Products.name}
          </p>

          <div className="flex items-center gap-1 mt-1">
            {Array(5)
              .fill("")
              .map((_, i) => (
                <img
                  key={i}
                  className="w-3"
                  src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                  alt=""
                />
              ))}
            <p className="text-[10px] text-gray-400">(4)</p>
          </div>

          <div className="flex items-end justify-between mt-3">
            <p className="text-sm font-medium text-primary">
              {currency}
              {Products.offerPrice}{" "}
              <span className="line-through text-xs text-gray-400">
                {currency}
                {Products.price}
              </span>
            </p>

            <div className="text-primary">
              {!cartItem[Products._id] ? (
                <button
                  onClick={() => addToCart(Products._id)}
                  className="flex items-center gap-1 bg-gray-100 border border-primary text-xs px-2 py-1 rounded"
                >
                  <img src={assets.cart_icon} alt="carticon" className="w-3.5" />
                  Add
                </button>
              ) : (
                <div className="flex items-center gap-2 bg-indigo-500/20 px-2 py-1 rounded">
                  <button
                    onClick={() => removeFromCart(Products._id)}
                    className="px-2 text-xs"
                  >
                    -
                  </button>
                  <span className="text-xs">
                    {cartItem[Products._id]}
                  </span>
                  <button
                    onClick={() => addToCart(Products._id)}
                    className="px-2 text-xs"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default ProductCart;
