import React from "react";
import { assets, categories } from "../assets/greencart_assets/assets";
import { useNavigate } from "react-router-dom";

const Category = () => {
  const navigate = useNavigate();

  return (
    <div className="mt-16">
      <p className="text-2xl md:text-3xl font-medium">Categories</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-7 mt-6 gap-6">
        {categories.map((item, index) => (
          <div
            key={index}
            onClick={() => {
              navigate(`/products/${item.path.toLowerCase()}`);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            style={{ backgroundColor: item.bgColor }}
            className="group rounded-lg py-5 px-3 flex flex-col justify-center items-center cursor-pointer hover:shadow-md transition"
          >
            <img
              src={item.image}
              alt={item.text}
              className="group-hover:scale-105 transition-transform duration-300 max-w-28"
            />
            <p className="text-xs font-medium mt-2">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
