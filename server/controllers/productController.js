const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');
const sendResponse = require('../utils/sendResponse');

// @desc    Create a product listing
// @route   POST /api/products
// @access  Private (artisan)
exports.createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create({ ...req.body, artisan: req.user._id });
  sendResponse(res, 201, product);
});

// @desc    Update a product listing
// @route   PUT /api/products/:id
// @access  Private (artisan - owner only)
exports.updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  if (product.artisan.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to modify this product');
  }
  Object.assign(product, req.body);
  await product.save();
  sendResponse(res, 200, product);
});

// @desc    Delete a product listing
// @route   DELETE /api/products/:id
// @access  Private (artisan - owner only)
exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  if (product.artisan.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to delete this product');
  }
  await product.deleteOne();
  sendResponse(res, 200, { deleted: true });
});

// @desc    Get a single product
// @route   GET /api/products/:id
// @access  Public
exports.getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('artisan', 'name avatar location');
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  sendResponse(res, 200, product);
});

// @desc    List / search / filter products
// @route   GET /api/products
// @access  Public
exports.listProducts = asyncHandler(async (req, res) => {
  const { category, search, minPrice, maxPrice, artisan, sort = '-createdAt', page = 1, limit = 12 } = req.query;

  const query = { status: { $ne: 'archived' } };
  if (category) query.category = category;
  if (artisan) query.artisan = artisan;
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }
  if (search) query.$text = { $search: search };

  const skip = (Number(page) - 1) * Number(limit);
  const products = await Product.find(query)
    .populate('artisan', 'name avatar location')
    .sort(sort)
    .skip(skip)
    .limit(Number(limit));

  const total = await Product.countDocuments(query);
  sendResponse(res, 200, products, { total, page: Number(page), pages: Math.ceil(total / limit) });
});

// @desc    Get products created by the logged-in artisan
// @route   GET /api/products/mine
// @access  Private (artisan)
exports.getMyProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ artisan: req.user._id }).sort('-createdAt');
  sendResponse(res, 200, products);
});
