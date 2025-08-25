const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  firstname: {
    type: String,
    required: true,
  },
  lastname: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  street: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  phone: {
    type: Number,
    required: true,
  },

  // link to user
  userId: {
    type: mongoose.Schema.Types.ObjectId, // reference to users collection
    ref: "User",
    required: true,
  },

  // store products in the order
  products: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product", // if you have a Product model
        required: true,
      },
      name: String, // optional if you want product name stored too
      qty: {
        type: Number,
        default: 1,
      },
    },
  ],

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Order", OrderSchema);
