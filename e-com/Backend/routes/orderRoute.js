import express from "express";
import Order from "../models/OrderModels.js";

const router = express.Router();

// create order API
router.post("/create-order", async (req, res) => {

  try {

    const order = new Order(req.body);

    const savedOrder = await order.save();

    res.status(201).json({
      success: true,
      message: "Order saved successfully",
      order: savedOrder
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});

export default router;