import React, { useEffect, useState } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import axios from 'axios';
import { FaCartPlus } from "react-icons/fa";
import { IoClose } from "react-icons/io5"; 
import { useCart } from '../context/CartContext';

const Single = () => {
  const { id } = useParams();
  const [single, setSingle] = useState(null);
  const { addToCart } = useCart();

  const getSingle = async () => {
    try {
      const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setSingle(res.data);
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  };

  useEffect(() => {
    if (id) getSingle();
  }, [id]);

  if (!single) return <div className="text-center mt-10 text-lg font-semibold">Loading...</div>;

  return (
    <div className="bg-gray-100 min-h-screen relative">
      <div className="p-6 max-w-lg mx-auto bg-white shadow-2xl rounded-md mt-10 text-center relative">
        
        {/*  Close Icon - top right corner */}
        <NavLink 
          to={`/category/${single.category}`} 
          className="absolute top-3 right-3 text-gray-600 hover:text-red-500 transition-all duration-300"
          title="Back to Category"
        >
          <IoClose size={28} />
        </NavLink>

        <img
          src={single.image}
          alt={single.title}
          className="w-64 h-64 object-contain mx-auto"
        />
        <h1 className="text-2xl font-semibold mt-4">{single.title}</h1>
        <p className="text-gray-600 mt-2">{single.description}</p>
        <p className="text-lg font-bold text-red-500 mt-3">${single.price}</p>

        <div className="flex items-center justify-center gap-4 mt-4">
          <label htmlFor="" className="text-sm font-medium text-gray-700">
            Quantity
          </label>
          <input
            type="number"
            min={1}
            value={1}
            className="w-20 border border-gray-300 rounded-lg px-3 py-1 
                       focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>

        {/*  Add to Cart Button */}
        <button
          onClick={() => addToCart(single)}
          className="flex items-center justify-center gap-2 w-full bg-red-500 text-white py-3 rounded-lg 
                     hover:bg-white hover:text-red-500 border border-red-500 
                     transition-all duration-300 ease-in-out transform hover:scale-105 mt-4"
        >
          <FaCartPlus className="text-xl" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Single;
