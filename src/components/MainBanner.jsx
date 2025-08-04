import React from "react";
import { assets } from "../assets/greencart_assets/assets";
import { Link } from "react-router-dom";

const MainBanner = () => {
  return (
    <div className="relative">
      <img
        src={assets.main_banner_bg}
        alt=""
        className="w-full hidden md:block"
      />
      <img
        src={assets.main_banner_bg_sm}
        alt=""
        className="w-full  md:hidden"
      />

      <div className="absolute bottom-15 sm:bottom-0 sm:top-1/2 sm:transform sm:-translate-y-1/2 flex flex-col sm:justify-center justify-end px-4 sm:px-8 lg:px-16">
        {/* Heading */}
        <div>
          <h1 className="text-gray-500 text-3xl md:text-4xl lg:text-5xl font-bold text-center md:text-left max-w-xl leading-tight">
            Freshness You Can Trust, Savings You Will Love!
          </h1>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-6">
          <Link
            to="/products"
            className="group flex items-center gap-2 px-6 sm:px-8 py-3 bg-primary hover:bg-primary-dull text-white font-medium rounded-full transition duration-300"
          >
            Shop Now
            <img
              src={assets.white_arrow_icon}
              alt="arrow"
              className="w-4 h-4 transform transition-transform group-hover:translate-x-1 sm:block"
            />
          </Link>

          <Link
            to="/deals"
            className="group flex items-center gap-2 px-6 sm:px-8 py-3 border border-black text-black font-medium rounded-full transition duration-300 hover:bg-gray-100"
          >
            Explore Deals
            <img
              src={assets.black_arrow_icon}
              alt="arrow"
              className="w-4 h-4 transform transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MainBanner;
