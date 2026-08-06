const asyncHandler = require('express-async-handler');
const Review = require('../models/Review');
const Course = require('../models/Course');
const Product = require('../models/Product');
const ArtisanProfile = require('../models/ArtisanProfile');
const Enrollment = require('../models/Enrollment');
const sendResponse = require('../utils/sendResponse');

const modelMap = { Course, Product, Artisan: ArtisanProfile };

const recalcRating = async (targetType, targetId) => {
  const stats = await Review.aggregate([
    { $match: { targetType, targetId } },
    { $group: { _id: '$targetId', avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);

  const avg = stats.length ? Math.round(stats[0].avg * 10) / 10 : 0;
  const count = stats.length ? stats[0].count : 0;

  if (targetType === 'Artisan') {
    await ArtisanProfile.findOneAndUpdate({ user: targetId }, { ratingAvg: avg, ratingCount: count });
  } else {
    const Model = modelMap[targetType];
    await Model.findByIdAndUpdate(targetId, { ratingAvg: avg, ratingCount: count });
  }
};

// @desc    Add or update a review/rating for a course, product, or artisan
// @route   POST /api/reviews
// @access  Private
exports.addReview = asyncHandler(async (req, res) => {
  const { targetType, targetId, rating, comment } = req.body;

  if (!['Course', 'Product', 'Artisan'].includes(targetType)) {
    res.status(400);
    throw new Error('Invalid review target type');
  }

  // Only students who completed/enrolled can review a course (keeps feedback authentic)
  if (targetType === 'Course') {
    const enrolled = await Enrollment.findOne({ student: req.user._id, course: targetId });
    if (!enrolled) {
      res.status(403);
      throw new Error('Only enrolled students can review this course');
    }
  }

  const review = await Review.findOneAndUpdate(
    { user: req.user._id, targetType, targetId },
    { rating, comment },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );

  await recalcRating(targetType, targetId);

  sendResponse(res, 201, review);
});

// @desc    Get all reviews for a given target
// @route   GET /api/reviews/:targetType/:targetId
// @access  Public
exports.getReviews = asyncHandler(async (req, res) => {
  const { targetType, targetId } = req.params;
  const reviews = await Review.find({ targetType, targetId })
    .populate('user', 'name avatar')
    .sort('-createdAt');
  sendResponse(res, 200, reviews);
});
