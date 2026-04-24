import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const CategoryPro = () => {
  const [products, setProducts] = useState([]);
  const { category } = useParams();
  const navigate = useNavigate();

  const getCategoryProducts = async () => {
    try {
      const res = await axios.get(`https://fakestoreapi.com/products/category/${category}`);
      setProducts(res.data);
    } catch (error) {
      console.log("Error fetching category products:", error);
    }
  };

  useEffect(() => {
    getCategoryProducts();
  }, [category]);
  window.scrollTo(0,0)

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      {/* Header with Back Button */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold capitalize">{category} Products</h1>

        {/*  Black Back Button */}
        <button
          onClick={() => navigate("/")}
          className="bg-black text-white px-4 py-2 rounded-md border border-black
                     hover:bg-white hover:text-black transition-all duration-300 ease-in-out"
        >
          ← Back to Home
        </button>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/single/${item.id}`)} 
              className="border p-4 rounded-md cursor-pointer hover:border-rose-500 hover:shadow-lg 
                         transition-all duration-300 ease-in-out transform hover:scale-105"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-contain"
              />
              <h2 className="mt-2 text-sm line-clamp-1 font-medium">{item.title}</h2>
              <p className="text-gray-700 font-semibold">${item.price}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500">Loading...</div>
      )}
    </div>
  );
};

export default CategoryPro;
