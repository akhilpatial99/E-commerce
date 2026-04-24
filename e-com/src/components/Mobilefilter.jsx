import React from 'react'
import { FaFilter } from "react-icons/fa";
import { getData } from '../context/DataContext';

const Mobilefilter = ({openFilter,setOpenFilter, search,
  setSearch,
  brand,
  setBrand,
  category,
  setCategory,
  priceRange,
  setPriceRange,
  handleBrandChange,
  handleCategoryChange,
  handleReset,}) => {
    const { categoryOnlyData, brandOnlyData } = getData();
    const toggleFilter =()=>{
        setOpenFilter(!openFilter)
        
    }
    const handleFullReset = () => {handleReset();
    setOpenFilter(false)
  };
  return (
    <>
    <div className='bg-gray-100 flex justify-between items-center md:hidden px-4 p-2 mt-5 '>
        <h1 className='font-semibold'>Filter</h1>
        <FaFilter onClick={(toggleFilter)} className='text-gray-800'/>
        
        </div>
        {
            openFilter ? <div className='bg-gray-100 p-2 md:hidden'>
                <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="bg-white p-2 rounded-md border-gray-400 border-2 w-full"
      />
       <h1 className="mt-5 font-semibold text-xl">Category</h1>
      <div className="flex flex-col gap-2 mt-3">
        {["All", ...categoryOnlyData].map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              type="checkbox"
              name={item}
              checked={category === item}
              onChange={handleCategoryChange}
            />
            <label className="cursor-pointer uppercase">{item}</label>
          </div>
        ))}
      </div>

      {/* Brand */}
      <h1 className="mt-5 font-semibold text-xl">Brand</h1>
      <select
        className="bg-white w-full p-2 border-gray-200 border-2 rounded-md mt-3"
        value={brand}
        onChange={handleBrandChange}
      >
        <option value="All">All</option>
        {brandOnlyData?.map((item, index) => (
          <option key={index} value={item}>
            {item}
          </option>
        ))}
      </select>
      <h1 className="mt-5 font-semibold text-xl">Price Range</h1>
      <div className="flex flex-col gap-2">
        <label>
          Price Range: ${priceRange[0]} - ${priceRange[1]}
        </label>
        <input
          type="range"
          min="0"
          max="1000"
          value={priceRange[1]}
          onChange={(e) =>
            setPriceRange([priceRange[0], Number(e.target.value)])} className='w-40'
        />
      </div>

      {/* Reset Button */}
      <button
        onClick={handleFullReset}
        
        className="bg-red-500 text-white rounded-md px-3 py-1 mt-5 cursor-pointer hover:bg-red-600 w-full"
      >
        
        Reset Filter
      </button>

            </div>:null
        }
        </>
  )
}

export default Mobilefilter