// models/Product.js
const mongoose = require('mongoose');
// const ProductSchema = new mongoose.Schema({
//   name: String,
//   price: Number,
// });
// module.exports = mongoose.model('Product', ProductSchema);

module.exports = mongoose.model(
  'Product',
  new mongoose.Schema({
    name: String,
    price: Number,
  })
);
