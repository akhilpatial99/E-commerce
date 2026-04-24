import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({

  name: String,
  city: String,
  state: String,
  postcode: String,
  country: String,
  phone: String,

  items: [
    {
      id: Number,
      title: String,
      price: Number,
      quantity: Number,
      image: String,
    }
  ],

  totalPrice: Number

},{timestamps:true});

const Order = mongoose.model("Order", orderSchema);

export default Order;