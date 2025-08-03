
import React from "react";
import {type Product } from "../types";

interface Props {
  products: Product[];
  addToCart: () => void;
}

const ProductCard: React.FC<Props> = ({ products, addToCart }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-6 px-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="border rounded-lg shadow p-4 flex flex-col items-center  hover:shadow-lg hover:scale-101 transition duration-200 bg-white w-93 "
        >
          <img
            src={product.image}
            alt={product.name}
            className=" h-43 w-78 object-cover rounded mb-2 bg-amber-400 "
          />
          <h3 className="font-semibold text-center hover:text-blue-400 cursor-pointer bg text-black">
            {product.name}
            <p className="text-center text-gray-600">₦{product.price}</p>
          </h3>
          <button
            onClick={addToCart}
            className="mt-4 px-3 py-3  bg-blue-600 text-white rounded hover:bg-blue-400 transition-all"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductCard;
