import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMapPin } from "react-icons/fi";
import { FaCaretDown } from "react-icons/fa";
import { BsCart4 } from "react-icons/bs";
import { IoCloseCircle } from "react-icons/io5";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import { useCart } from "../context/CartContext";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";

const Navbar = ({ location, getLocation, openDropdown, setOpenDropdown }) => {
  const { cartItem } = useCart();
  const [openNav, setOpenNav] = useState(false);

  const toggleDropdown = () => setOpenDropdown(!openDropdown);

  return (
    <div className="bg-white py-3 shadow-2xl px-3 md:px-0 relative z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6">
        {/* *************** Logo + Location *************** */}
        <div className="flex gap-6 items-center">
          {/* Logo */}
          <Link to="/">
            <h1 className="font-bold text-3xl">
              <span className="text-red-500 font-serif">Z</span>apto
            </h1>
          </Link>

          {/* Location Section - HIDDEN on mobile */}
          <div
            className="md:flex gap-1 items-center cursor-pointer text-gray-700 hidden"
            onClick={toggleDropdown}
          >
            <FiMapPin className="text-red-500" />
            <span className="font-semibold text-sm">
              {location ? (
                <div className="-space-y-2">
                  <p>{location.city || location.town || location.village || location.county}</p>
                  <p>{location.state}</p>
                </div>
              ) : (
                "Add Address"
              )}
            </span>
            <FaCaretDown />
          </div>

          {/* Dropdown for Location */}
          {openDropdown && (
            <div className="w-[250px] shadow-2xl z-50 bg-white fixed top-16 left-60 border-2 p-5 rounded-md">
              <h1 className="font-semibold mb-4 text-xl flex justify-between">
                Change Location
                <span onClick={toggleDropdown} className="cursor-pointer">
                  <IoCloseCircle />
                </span>
              </h1>
              <button
                onClick={getLocation}
                className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer hover:bg-red-400 w-full"
              >
                Get Current Location
              </button>
            </div>
          )}
        </div>

        {/* *************** Navigation *************** */}
        <nav className="flex items-center gap-6">
          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-7 items-center text-lg font-semibold">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `cursor-pointer pb-1 ${
                  isActive ? "border-b-2 border-red-500 text-red-500" : "text-black"
                }`
              }
            >
              <li>Home</li>
            </NavLink>
            <NavLink
              to="/product"
              className={({ isActive }) =>
                `cursor-pointer pb-1 ${
                  isActive ? "border-b-2 border-red-500 text-red-500" : "text-black"
                }`
              }
            >
              <li>Products</li>
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `cursor-pointer pb-1 ${
                  isActive ? "border-b-2 border-red-500 text-red-500" : "text-black"
                }`
              }
            >
              <li>About</li>
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `cursor-pointer pb-1 ${
                  isActive ? "border-b-2 border-red-500 text-red-500" : "text-black"
                }`
              }
            >
              <li>Contact</li>
            </NavLink>
          </ul>

          {/* Cart Icon */}
          <div className="relative">
            <Link to="/cart">
              <BsCart4 className="h-7 w-7" />
              <span className="bg-red-500 text-white text-xs rounded-full px-1.5 absolute -top-2 -right-2">
                {cartItem.length}
              </span>
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:block">
            <SignedOut>
              <SignInButton className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer hover:bg-red-400 transition" />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            {openNav ? (
              <RxCross2
                onClick={() => setOpenNav(false)}
                className="h-7 w-7 cursor-pointer text-red-500"
              />
            ) : (
              <RxHamburgerMenu
                onClick={() => setOpenNav(true)}
                className="h-7 w-7 cursor-pointer text-gray-800"
              />
            )}
          </div>
        </nav>
      </div>

      {/* ***************  Mobile Full-Screen Menu *************** */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-start pt-24 gap-7 text-2xl font-semibold transition-all duration-500 ${
          openNav
            ? "opacity-100 visible backdrop-blur-2xl bg-white/80"
            : "opacity-0 invisible"
        }`}
      >
        {/* Cross Button */}
        <button
          onClick={() => setOpenNav(false)}
          className="absolute top-6 right-6 text-gray-700 hover:text-red-500 transition-all"
        >
          <RxCross2 size={25} />
        </button>

        {/* Navigation Links */}
        <NavLink
          to="/"
          onClick={() => setOpenNav(false)}
          className={({ isActive }) =>
            `px-6 py-2 rounded-xl shadow-md ${
              isActive ? "bg-red-500 text-white" : "bg-white text-gray-700 hover:bg-red-100"
            } transition-all duration-300`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/product"
          onClick={() => setOpenNav(false)}
          className={({ isActive }) =>
            `px-6 py-2 rounded-xl shadow-md ${
              isActive ? "bg-red-500 text-white" : "bg-white text-gray-700 hover:bg-red-100"
            } transition-all duration-300`
          }
        >
          Products
        </NavLink>
        <NavLink
          to="/about"
          onClick={() => setOpenNav(false)}
          className={({ isActive }) =>
            `px-6 py-2 rounded-xl shadow-md ${
              isActive ? "bg-red-500 text-white" : "bg-white text-gray-700 hover:bg-red-100"
            } transition-all duration-300`
          }
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          onClick={() => setOpenNav(false)}
          className={({ isActive }) =>
            `px-6 py-2 rounded-xl shadow-md ${
              isActive ? "bg-red-500 text-white" : "bg-white text-gray-700 hover:bg-red-100"
            } transition-all duration-300`
          }
        >
          Contact
        </NavLink>

        {/* Auth Buttons for Mobile */}
        <div className="md:hidden mt-8">
          <SignedOut>
            <SignInButton className="bg-red-500 text-white px-5 py-2 rounded-xl shadow-md cursor-pointer hover:bg-red-400 transition" />
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
