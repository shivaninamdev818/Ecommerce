import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext"
import ProductItem from "./ProductItem";
import Title from "./Title";
const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [bestseller, setBestSeller] = useState([]);

  useEffect(() => {
    const bestProduct = products.filter((item) => (item.bestseller));
    setBestSeller(bestProduct.slice(0, 5));
  }, [products])

  return (
    <div className="my-10">
      <div className="text-center py-8 text-3xl">
        <Title text1={'BEST'} text2={'COLLECTIONS'} />
        <p className="w-3/4 m-auto text-xs sm:text-sm text-gray-600 md:text-base">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum has been the.</p>
      </div>
      {/*rendering product*/}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {
          bestseller.map((item, index) => (
            <ProductItem
              key={index}
              image={item.image}
              id={item._id}
              price={item.price}
              name={item.name}
            />
          ))
        }
      </div>
    </div>
  )
};
export default BestSeller;