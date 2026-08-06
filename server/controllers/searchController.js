const asyncHandler = require('express-async-handler');
const Course = require('../models/Course');
const Product = require('../models/Product');
const User = require('../models/User');
const Exhibition = require('../models/Exhibition');
const sendResponse = require('../utils/sendResponse');

// @desc    Global search across courses, products, artisans, exhibitions
// @route   GET /api/search?q=pottery
// @access  Public
exports.globalSearch = asyncHandler(async (req, res) => {
  const { q } = req.query;
  if (!q || q.trim().length === 0) {
    return sendResponse(res, 200, { courses: [], products: [], artisans: [], exhibitions: [] });
  }

  const regex = new RegExp(q, 'i');

  const [courses, products, artisans, exhibitions] = await Promise.all([
    Course.find({ status: 'published', $or: [{ title: regex }, { craftCategory: regex }, { tags: regex }] }).limit(8),
    Product.find({ status: { $ne: 'archived' }, $or: [{ title: regex }, { category: regex }] }).limit(8),
    User.find({ role: 'artisan', name: regex }).select('name avatar location').limit(8),
    Exhibition.find({ $or: [{ title: regex }, { venueName: regex }, { category: regex }] }).limit(8),
  ]);

  sendResponse(res, 200, { courses, products, artisans, exhibitions });
});
