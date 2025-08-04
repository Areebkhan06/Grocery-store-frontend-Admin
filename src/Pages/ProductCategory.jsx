import React from "react";
import { useAppContext } from "../Context/AppContext";
import { useParams } from "react-router-dom";
import { categories } from "../assets/greencart_assets/assets";
import ProductCart from "../components/ProductCart";

const ProductCategory = () => {
  const { Products } = useAppContext();
  const { category } = useParams();
  const searcgedCategory = categories.find(
    (item) => item.path.toLowerCase() === category
  );

  const filterProducts = Products.filter(
    (item) => item.category.toLowerCase() === category
  );


  return (
    <div className="mt-16">
      {searcgedCategory && (
        <div className="flex flex-col items-end w-max">
          <h1 className="text-2xl font-medium">{searcgedCategory.text.toUpperCase()}</h1>
          <p className="w-16 h-0.5 bg-primary rounded-full"></p>
        </div>
      )}

      {filterProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 mt-10 pb-16">
            {filterProducts.filter((item)=>item.inStock).map((item,index)=>(
                <ProductCart key={index} Products={item} />
            ))}
        </div>
      ):(
        <div className="flex items-center justify-center h-[60vh]">
            <p>No Products found in this category</p>
        </div>
      )}
    </div>
  );
};

export default ProductCategory;
