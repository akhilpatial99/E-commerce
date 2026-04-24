import React from "react";
import { getData } from "../context/DataContext";
import { useNavigate } from "react-router-dom";

const Category = () => {
  const { categoryOnlyData } = getData();
  const navigate = useNavigate();

  return (
    <div className="bg-[#101829]">
      <div
        className="
          max-w-7xl mx-auto 
          flex flex-wrap gap-4 sm:gap-6 md:gap-10 lg:gap-16 
          items-center justify-center 
          py-6 px-4
        "
      >
        {categoryOnlyData?.map((item, index) => (
          <div key={index}>
            <button
              onClick={() => navigate(`/category/${item}`)}
              className="
                bg-rose-500 text-white 
                px-4 py-2 rounded-md 
                cursor-pointer 
                hover:bg-red-400 
                transition duration-300
                text-sm sm:text-base
              "
            >
              {item}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
