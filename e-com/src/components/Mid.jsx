import React from "react";

const Mid = () => {
  return (
    <section
      className="relative flex mt-4 items-center justify-center text-center text-white py-24 px-6 rounded-3xl overflow-hidden bg-gradient-to-r from-gray-900 via-red-700 to-gray-900 shadow-2xl"
    >
    
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent animate-pulse"></div>

      
      <div className="relative z-10 max-w-3xl animate-fade-up">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          Next-Gen Electronics at Your Fingertips
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10">
          Discover cutting-edge tech with unbeatable prices and free shipping on all orders.
        </p>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-10 rounded-full transition-transform transform hover:scale-105 shadow-[0_0_20px_rgba(59,130,246,0.6)]">
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default Mid;
