// routes/product.routes.js

const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const {
  createProduct,
  getproducts,
} = require('../controllers/product.controller');

// router.get('/', auth, getproducts);
// router.post('/', auth, createProduct);

router.get('/', auth, getproducts); // GET /api/products
router.post('/', auth, createProduct); // POST /api/products

module.exports = router;
