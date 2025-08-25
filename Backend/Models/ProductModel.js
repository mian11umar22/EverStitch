const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  image: {
    type: [String], // Cloudinary URLs ka array
    required: true,
  },

  category: {
    type: String,
    enum: ["Men", "Women", "Kids"],
    required: true,
  },

  subCategory: {
    type: String,
    enum: ["Topwear", "Bottomwear", "Winterwear"],
    required: true,
  },

  sizes: {
    type: [String], 
    default: [],
  },

  bestseller: {
    type: Boolean,
    default: false,
  },

  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Product", ProductSchema);
