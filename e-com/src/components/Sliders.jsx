import React, { useEffect } from "react";
import { getData } from "../context/DataContext";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { FaArrowAltCircleLeft, FaArrowCircleRight } from "react-icons/fa";
import Category from "./Category";

const SamplePrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        zIndex: 5,
        left: "20px",
      }}
      onClick={onClick}
    >
      {/* <FaArrowAltCircleLeft
        style={{
          margin: "-33px",
          marginLeft: "-11px",
          fontSize: "35px",
          cursor: "pointer",
          background: "black",
          borderRadius: "50%",
          boxShadow: "0 0 10px rgba(0,0,0,0.3)",
          color: "white",
        }}
      /> */}
    </div>
  );
};

const SampleNextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        zIndex: 5,
        right: "20px",
      }}
      onClick={onClick}
    >
      {/* <FaArrowCircleRight
        style={{
          margin: "-33px",
          marginLeft: "-11px",
          fontSize: "35px",
          cursor: "pointer",
          background: "black",
          borderRadius: "50%",
          boxShadow: "0 0 10px rgba(0,0,0,0.3)",
          color: "white",
        }}
      /> */}
    </div>
  );
};

const Sliders = () => {
  const { data, fetchAllProducts } = getData();

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const settings = {
    dots: false,
    autoplay: true,
    autoplaySpeed: 2000,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };

  return (
    <div className="relative bg-white">
      <Slider {...settings}>
        {data
          ?.filter((item) => item.category === "electronics")
          ?.slice(0, 5)
          ?.map((item, index) => (
            <div key={index} className="bg-purple-500">
              {/* ✅ Full Height Section */}
              <div
                className="flex flex-col md:flex-row gap-8 justify-center items-center 
                           min-h-[100vh] px-5 md:px-10 py-8 lg:py-14"
              >
                {/* Left Side Text */}
                <div className="space-y-4 md:space-y-3 md:w-1/2 text-center md:text-left">
                  <h3 className="text-black font-semibold text-3xl md:text-5xl">
                    Powering Your World with the Best in Electronics
                  </h3>
                  <h1 className="md:text-2xl text-xl line-clamp-2 font-bold uppercase text-white">
                    {item.title}
                  </h1>
                  <p className="text-gray-200 text-sm md:text-base line-clamp-3">
                    {item.description}
                  </p>
                  <button className="bg-red-500 text-white px-5 py-2 rounded-md cursor-pointer mt-2 hover:bg-red-600 hover:text-black border transition">
                    Shop Now
                  </button>
                </div>

                {/* Right Side Image */}
                <div className="w-full md:w-1/2 flex justify-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-40 sm:w-52 md:w-72 lg:w-96 object-contain hover:scale-105 transition-all shadow-2xl shadow-amber-500"
                  />
                </div>
              </div>
            </div>
          ))}
      </Slider>
      <Category />
    </div>
  );
};

export default Sliders;
