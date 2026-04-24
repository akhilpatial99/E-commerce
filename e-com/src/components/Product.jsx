import React, { useEffect, useState } from "react";
import { getData } from "../context/DataContext";
import Filter from "./Filter";
import { FaCartPlus } from "react-icons/fa";
import Pagination from "./Pagination";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useUser } from "@clerk/clerk-react"; //  import from Clerk
import { toast } from "react-toastify";
import Mobilefilter from "./Mobilefilter";

const Product = () => {
  const { data } = getData();
  const { addToCart } = useCart();
  const { isSignedIn } = useUser(); //  get login status
  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const [openFilter,setOpenFilter]=useState(false)

  const handleBrandChange = (e) => {
    setBrand(e.target.value);
    setPage(1);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.name);
    setPage(1);
    setOpenFilter(false)
  };

  const pageHandler = (selectedPage) => {
    setPage(selectedPage);
    setOpenFilter(false)
    window.scrollTo(0,0)
  };

  useEffect(() => {
    if (!data) return;

    const filtered = data.filter((item) => {
      const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "All" || item.category === category;
      const matchBrand = brand === "All" || item.brand === brand;
      const matchPrice = item.price >= priceRange[0] && item.price <= priceRange[1];
      return matchSearch && matchCategory && matchBrand && matchPrice;
    });

    setFilteredData(filtered);
  }, [data, search, brand, category, priceRange]);

  const dynamicPage = Math.ceil(filteredData?.length / 6);

  const handleReset = () => {
    setSearch("");
    setCategory("All");
    setBrand("All");
    setPriceRange([0, 1000]);
    setFilteredData(data);
  };

  const handleAddToCart = (item) => {
    if (!isSignedIn) {
      toast.warn(" Please login first to add items to your cart.");
      return;
    }
    addToCart(item);
    // toast.success(`"${item.title}" added to your cart!`);
  };

  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="flex gap-8">
      <div className="hidden md:block">
      {/* Sidebar Filter */}
      <Filter
        search={search}
        setSearch={setSearch}
        brand={brand}
        setBrand={setBrand}
        category={category}
        setCategory={setCategory}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        handleBrandChange={handleBrandChange}
        handleCategoryChange={handleCategoryChange}
        handleReset={handleReset}
      />
      </div>

      {/* Main Content */}
      <div className="flex flex-col w-full ">
         <Mobilefilter openFilter={openFilter} setOpenFilter={setOpenFilter} 
        search={search}
        setSearch={setSearch}
        brand={brand}
        setBrand={setBrand}
        category={category}
        setCategory={setCategory}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        handleBrandChange={handleBrandChange}
        handleCategoryChange={handleCategoryChange}
        handleReset={handleReset}
      />
        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-8 justify-items-center px-2 sm:px-4">
      
          {
          filteredData.length > 0 ? (
            filteredData
              ?.slice(page * 8 - 8, page * 8)
              .map((item) => (
                <div
                  key={item.id}
                  className="border rounded-xl p-4 bg-white shadow-md hover:shadow-lg 
           flex flex-col items-center justify-between 
           transition-all duration-300 ease-in-out transform hover:scale-105 
           w-full  cursor-pointer"

                >
                  {/* Image Click */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-32 h-32 object-contain mx-auto"
                    onClick={() => handleProductClick(item.id)}
                  />
                  <h2
                    className="font-semibold mt-3 text-sm line-clamp-2 text-center"
                    onClick={() => handleProductClick(item.id)}
                  >
                    {item.title}
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">${item.price}</p>

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="bg-red-500 text-white flex items-center justify-center gap-2 
                                py-2 rounded-md mt-2 hover:bg-white hover:text-red-500 
                               border border-red-500 transition-all duration-300 ease-in-out 
                               transform hover:scale-105 w-full"
                  >
                    <FaCartPlus className="text-lg" />
                    Add to Cart
                  </button>
                </div>
              ))
          ) : (
            <p className="text-gray-600 text-center col-span-3">
              No products found.
            </p>
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-10 mb-10">
          <Pagination
            pageHandler={pageHandler}
            page={page}
            dynamicPage={dynamicPage}
          />
        </div>
      </div>
    </div>
  );
};

export default Product;
