// In routes/orderRoutes.js or similar
const express = require('express');
const router = express.Router();
const Order  = require("../database/orderModel")// Mongoose model

router.post('/create-order', async (req, res) => {
  try {
    const { productId, quantity, price, email, productName } = req.body;

    const newOrder = new Order({
      productId,
      quantity,
      price,
      email,
      productName,
      status: "Pending"
    });

    await newOrder.save();
    res.status(201).json({ message: "Order stored successfully" });
  } catch (error) {
    console.error("Error saving order:", error);
    res.status(500).json({ error: "Failed to store order" });
  }
});

module.exports = router;
