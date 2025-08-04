import React, { useEffect, useState } from "react";
import { useAppContext } from "../Context/AppContext";
import ProductCart from "../components/ProductCart";

const AllOrders = () => {
  const { Products, searchQuery, setsearchQuery } = useAppContext();

  const [filterProducts, setfilterProducts] = useState([]);

  useEffect(() => {
    if (searchQuery.length > 0) {
      setfilterProducts(
        Products.filter((product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    } else {
      setfilterProducts(Products);
    }
  }, [Products, searchQuery]);
  return (
    <div className="mt-16">
      <div className="flex flex-col items-end w-max">
        <p className="text-2xl font-medium uppercase">All Products</p>
        <div className="w-16 h-0.5 bg-primary rounded-full"></div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-10 pb-16">
        {filterProducts.filter((product)=>product.inStock).map((item,index)=>(
          <ProductCart key={index} Products={item} />
        ))}
      </div>
    </div>
  );
};

export default AllOrders;

// 2:27
