import React from "react";
import ProductCart from "./ProductCart";
import { useAppContext } from "../Context/AppContext";

const BestSeller = () => {
  const { Products } = useAppContext();
  return (
    <div className="mt-16">
      <p className="text-2xl md:text-3xl font-medium">Best Seller</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-3 md:gap-6 lg:grid-cols-5 mt-6">
        {Products.filter((product) => product.inStock)
          .slice(0, 5)
          .map((product, index) => (
            <ProductCart key={index} Products={product} />
          ))}
      </div>
    </div>
  );
};

export default BestSeller;
