import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate("/product"); // redirects to the Product page
    window.scrollTo(0,0)
  };

  return (
    <section className="flex justify-center items-center min-h-screen bg-gray-100 px-6">
      <div className="bg-white shadow-2xl rounded-2xl p-10 max-w-3xl text-center border border-gray-200">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
          About Our Store
        </h1>

        <p className="text-lg leading-relaxed mb-6 text-gray-600">
          Welcome to <span className="font-semibold text-gray-900">ShopEase</span> — 
          your one-stop destination for all things fashion, tech, and lifestyle. 
          We’re passionate about bringing you the latest trends and high-quality products 
          at unbeatable prices. Whether you’re shopping for your home, wardrobe, 
          or gadgets, we’ve got something for everyone.
        </p>

        <p className="text-lg leading-relaxed mb-10 text-gray-600">
          Our mission is simple: to make online shopping easy, enjoyable, and reliable.
          With fast shipping, secure payments, and 24/7 customer support, we’re here 
          to give you the best shopping experience possible.
        </p>

        <button
          onClick={handleShopNow}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105"
        >
           Shop Now
        </button>
      </div>
    </section>
  );
};

export default About;
