const express = require('express');
const router = express.Router();
const {
  createProduct,
  updateProduct,
  deleteProduct,
  getProduct,
  listProducts,
  getMyProducts,
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', listProducts);
router.get('/mine', protect, authorize('artisan'), getMyProducts);
router.post('/', protect, authorize('artisan'), createProduct);
router.get('/:id', getProduct);
router.put('/:id', protect, authorize('artisan', 'admin'), updateProduct);
router.delete('/:id', protect, authorize('artisan', 'admin'), deleteProduct);

module.exports = router;
