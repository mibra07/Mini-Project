// controllers/product.controller.js
const Product = require('../models/Product');
// CREATE
exports.createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.json({ product });
};

// READ - Get all products
exports.getproducts = async (req, res) => {
  const products = await Product.find(req.body); // get all products
  res.json({ products });
};
