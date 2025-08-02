const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  productId: String,
  productName: String,
  quantity: Number,
  price: Number,
  email: String,
  status: {
    type: String,
    default: "Pending"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", orderSchema);
