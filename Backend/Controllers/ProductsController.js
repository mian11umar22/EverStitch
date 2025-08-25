const fs = require("fs");
const path = require("path");
const Product = require("../Models/ProductModel");
const cloudinary = require("../config/Cloudinary");

exports.firsttimeupload = async (req, res) => {
  try {
    const filePath = path.join(__dirname, "../assets.json");
    console.log(filePath);
    // read local JSON file
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    let allProducts = [];

    for (let item of data) {
      let uploadedimages = [];

      // upload each image to cloudinary
      for (let localpath of item.image) {
        const result = await cloudinary.uploader.upload(localpath, {
          folder: "products",
        });
        uploadedimages.push(result.secure_url);
      }

      // replace local image paths with cloudinary urls
      item.image = uploadedimages;

      // save in DB
      const productdata = new Product(item);
      await productdata.save();

      allProducts.push(productdata);
    }

    res.status(200).json({
      message: "Products uploaded successfully",
      data: allProducts,
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({
      message: err.message || err,
    });
  }
};
exports.getproducts = async (req, res) => {
  const data = await Product.find();
  res.status(200).json({
    data,
  });
};
exports.Homeproducts = async (req, res) => {
  const data = await Product.find().limit(10);
  res.status(200).json({
    data,
  });
};
exports.BestSeller = async (req, res) => {
  const data = await Product.find({ bestseller: true });
  res.status(200).json({
    data,
  });
};
exports.collections = async (req, res) => {
  try {
    const { category, subCategory } = req.query;

    let filter = {};

    if (category) {
      filter.category = { $in: category.split(",") };
    }

    if (subCategory) {
      filter.subCategory = { $in: subCategory.split(",") };
    }

    const data = await Product.find(filter);

    res.status(200).json({ data });
  } catch (err) {
    console.log(err);
    res.status(400).json({ message: err.message });
  }
};
exports.SingleProduct = async (req, res) => {
  try {
    const { id } = req.params; // or req.params if you send it in the URL

    const data = await Product.findById(id);

    if (!data) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
