const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Product = require('../models/Product');
const sendResponse = require('../utils/sendResponse');

// @desc    Place an order for one or more products (mock payment settles instantly)
// @route   POST /api/orders
// @access  Private
exports.createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress, paymentMethod } = req.body;

  if (!items || !items.length) {
    res.status(400);
    throw new Error('Order must contain at least one item');
  }

  const orderItems = [];
  let totalAmount = 0;

  for (const item of items) {
    const product = await Product.findById(item.product);
    if (!product) {
      res.status(404);
      throw new Error(`Product not found: ${item.product}`);
    }
    if (product.stock < item.quantity) {
      res.status(400);
      throw new Error(`Insufficient stock for "${product.title}". Only ${product.stock} left.`);
    }

    const unitPrice = product.discountPrice > 0 ? product.discountPrice : product.price;
    totalAmount += unitPrice * item.quantity;

    orderItems.push({
      product: product._id,
      artisan: product.artisan,
      title: product.title,
      image: product.images[0] || '',
      quantity: item.quantity,
      price: unitPrice,
    });

    product.stock -= item.quantity;
    product.unitsSold += item.quantity;
    if (product.stock === 0) product.status = 'out_of_stock';
    await product.save();
  }

  const order = await Order.create({
    buyer: req.user._id,
    items: orderItems,
    totalAmount,
    shippingAddress,
    paymentMethod: paymentMethod || 'mock',
    paymentStatus: 'paid',
  });

  sendResponse(res, 201, order);
});

// @desc    Get logged-in buyer's orders
// @route   GET /api/orders/mine
// @access  Private
exports.getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ buyer: req.user._id }).sort('-createdAt');
  sendResponse(res, 200, orders);
});

// @desc    Get orders containing the logged-in artisan's products
// @route   GET /api/orders/artisan-sales
// @access  Private (artisan)
exports.getArtisanSales = asyncHandler(async (req, res) => {
  const orders = await Order.find({ 'items.artisan': req.user._id }).sort('-createdAt');
  // Only return the relevant line items for this artisan, plus order-level info
  const sales = orders.map((o) => ({
    orderId: o._id,
    createdAt: o.createdAt,
    orderStatus: o.orderStatus,
    buyer: o.buyer,
    items: o.items.filter((i) => i.artisan.toString() === req.user._id.toString()),
  }));
  sendResponse(res, 200, sales);
});

// @desc    Update order status (artisan/admin)
// @route   PUT /api/orders/:id/status
// @access  Private (artisan/admin)
exports.updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  const isSeller = order.items.some((i) => i.artisan.toString() === req.user._id.toString());
  if (!isSeller && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to update this order');
  }
  order.orderStatus = req.body.orderStatus || order.orderStatus;
  await order.save();
  sendResponse(res, 200, order);
});
