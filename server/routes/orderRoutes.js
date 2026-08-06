const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getArtisanSales,
  updateOrderStatus,
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, createOrder);
router.get('/mine', protect, getMyOrders);
router.get('/artisan-sales', protect, authorize('artisan'), getArtisanSales);
router.put('/:id/status', protect, authorize('artisan', 'admin'), updateOrderStatus);

module.exports = router;
