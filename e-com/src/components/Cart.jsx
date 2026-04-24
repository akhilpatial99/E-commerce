import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { FaRegTrashAlt } from "react-icons/fa";
import { LuNotebook } from "react-icons/lu";
import { MdDeliveryDining } from "react-icons/md";
import { BiLogoShopify } from "react-icons/bi";
import { useUser } from "@clerk/clerk-react";

const Cart = ({ location, getLocation }) => {
  const { cartItem, updateQuantity, deleteItem } = useCart();
  const { user } = useUser();

  // Delivery address state
  const [address, setAddress] = useState({
    name: user?.fullName || "",
    city: "",
    state: "",
    postcode: "",
    country: "",
    phone: "",
  });

  // Update address if location changes
  useEffect(() => {
    if (location) {
      setAddress({
        name: user?.fullName || "",
        city: location.city || "",
        state: location.state || "",
        postcode: location.postcode || "",
        country: location.country || "",
        phone: "",
      });
    }
  }, [location, user]);

  // Calculate total price
  const totalPrice = cartItem.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Save address button
  const handleSubmit = () => {
    if (!address.phone) {
      alert("Please enter phone number");
      return;
    }

    alert("Address Saved Successfully");
    console.log("Saved Address:", address);
  };

  // Checkout button → send data to backend
  const handleCheckout = async () => {
    if (!address.phone) {
      alert("Please enter phone number");
      return;
    }

    if (cartItem.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const orderData = {
      ...address,
      items: cartItem,
      totalPrie: totalPrice,
    };

    try {
      // Correct
     const res = await fetch("http://localhost:5000/api/order/create-order", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(orderData),
});

      const data = await res.json();

      if (data.success) {
        alert("Order placed successfully!");
        console.log("Order saved:", data.order);
      } else {
        alert("Failed to place order: " + data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong while placing the order.");
    }
  };

  return (
    <div className="mt-10 max-w-6xl mx-auto mb-5">
      {cartItem.length > 0 ? (
        <div>
          <h1 className="font-bold text-2xl">My Cart ({cartItem.length})</h1>

          {/* CART ITEMS */}
          <div className="mt-10">
            {cartItem.map((item, index) => (
              <div
                key={index}
                className="bg-gray-100 p-5 rounded-md flex items-center justify-between mt-3 w-full"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 rounded-md"
                  />
                  <div>
                    <h1 className="md:w-40 w-23 line-clamp-2">{item.title}</h1>
                    <p className="text-red-500 font-semibold text-lg">
                      ${item.price}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQuantity(item.id, "decrease")}
                    className="bg-gray-300 px-2 rounded"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, "increase")}
                    className="bg-gray-300 px-2 rounded"
                  >
                    +
                  </button>
                </div>

                <span onClick={() => deleteItem(item.id)} className="p-3">
                  <FaRegTrashAlt className="text-red-500 text-2xl cursor-pointer" />
                </span>
              </div>
            ))}
          </div>

          {/* BILL & DELIVERY SECTION */}
          <div className="grid md:grid-cols-2 gap-20 mt-10">
            {/* DELIVERY INFO */}
            <div className="bg-gray-100 rounded-md p-7 space-y-3">
              <h1 className="font-bold text-xl">Delivery Info</h1>

              <div className="flex flex-col space-y-1">
                <label>Full Name</label>
                <input
                  type="text"
                  className="p-2 rounded-md border"
                  value={address.name}
                  onChange={(e) =>
                    setAddress({ ...address, name: e.target.value })
                  }
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label>City</label>
                <input
                  type="text"
                  className="p-2 rounded-md border"
                  value={address.city}
                  onChange={(e) =>
                    setAddress({ ...address, city: e.target.value })
                  }
                />
              </div>

              <div className="flex gap-5">
                <div className="flex flex-col w-full">
                  <label>State</label>
                  <input
                    type="text"
                    className="p-2 rounded-md border"
                    value={address.state}
                    onChange={(e) =>
                      setAddress({ ...address, state: e.target.value })
                    }
                  />
                </div>
                <div className="flex flex-col w-full">
                  <label>Post Code</label>
                  <input
                    type="text"
                    className="p-2 rounded-md border"
                    value={address.postcode}
                    onChange={(e) =>
                      setAddress({ ...address, postcode: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="flex gap-5">
                <div className="flex flex-col w-full">
                  <label>Country</label>
                  <input
                    type="text"
                    className="p-2 rounded-md border"
                    value={address.country}
                    onChange={(e) =>
                      setAddress({ ...address, country: e.target.value })
                    }
                  />
                </div>
                <div className="flex flex-col w-full">
                  <label>Phone</label>
                  <input
                    type="text"
                    placeholder="Enter phone"
                    className="p-2 rounded-md border"
                    value={address.phone}
                    onChange={(e) =>
                      setAddress({ ...address, phone: e.target.value })
                    }
                  />
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="bg-red-500 text-white py-2 rounded-md w-full mt-3"
              >
                Save Address
              </button>

              <div className="text-center text-gray-500">OR</div>

              <button
                onClick={getLocation}
                className="bg-red-500 text-white py-2 rounded-md w-full"
              >
                Detect Location
              </button>
            </div>

            {/* BILL DETAILS */}
            <div className="bg-white border shadow-xl rounded-md p-7 h-max space-y-3">
              <h1 className="font-bold text-xl">Bill Details</h1>

              <div className="flex justify-between">
                <h1 className="flex gap-1 items-center">
                  <LuNotebook /> Items
                </h1>
                <p>${totalPrice.toFixed(2)}</p>
              </div>

              <div className="flex justify-between">
                <h1 className="flex gap-1 items-center">
                  <MdDeliveryDining /> Delivery
                </h1>
                <p className="text-green-600">Free</p>
              </div>

              <div className="flex justify-between">
                <h1 className="flex gap-1 items-center">
                  <BiLogoShopify /> Handling
                </h1>
                <p>$5</p>
              </div>

              <hr />

              <div className="flex justify-between font-semibold text-lg">
                <h1>Total</h1>
                <p>${(totalPrice + 5).toFixed(2)}</p>
              </div>

              <button
                onClick={handleCheckout}
                className="bg-red-500 text-white py-2 rounded-md w-full"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-500 text-lg mt-10">
          Cart is Empty
        </div>
      )}
    </div>
  );
};

export default Cart;