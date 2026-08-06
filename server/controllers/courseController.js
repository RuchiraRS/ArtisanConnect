const asyncHandler = require('express-async-handler');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Review = require('../models/Review');
const sendResponse = require('../utils/sendResponse');

// @desc    Create a new course (with demo session, syllabus, pricing, duration)
// @route   POST /api/courses
// @access  Private (artisan)
exports.createCourse = asyncHandler(async (req, res) => {
  const course = await Course.create({ ...req.body, artisan: req.user._id });
  sendResponse(res, 201, course);
});

// @desc    Update a course
// @route   PUT /api/courses/:id
// @access  Private (artisan - owner only)
exports.updateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }
  if (course.artisan.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to modify this course');
  }

  Object.assign(course, req.body);
  await course.save();
  sendResponse(res, 200, course);
});

// @desc    Delete a course
// @route   DELETE /api/courses/:id
// @access  Private (artisan - owner only)
exports.deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }
  if (course.artisan.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to delete this course');
  }
  await course.deleteOne();
  sendResponse(res, 200, { deleted: true });
});

// @desc    Get single course with reviews
// @route   GET /api/courses/:id
// @access  Public
exports.getCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id).populate('artisan', 'name avatar bio location');
  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }
  const reviews = await Review.find({ targetType: 'Course', targetId: course._id })
    .populate('user', 'name avatar')
    .sort('-createdAt');

  sendResponse(res, 200, { course, reviews });
});

// @desc    List / search / filter published courses
// @route   GET /api/courses
// @access  Public
exports.listCourses = asyncHandler(async (req, res) => {
  const { category, search, minPrice, maxPrice, level, artisan, sort = '-createdAt', page = 1, limit = 12 } = req.query;

  const query = { status: 'published' };
  if (category) query.craftCategory = category;
  if (level) query.level = level;
  if (artisan) query.artisan = artisan;
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }
  if (search) query.$text = { $search: search };

  const skip = (Number(page) - 1) * Number(limit);
  const courses = await Course.find(query)
    .populate('artisan', 'name avatar location')
    .sort(sort)
    .skip(skip)
    .limit(Number(limit));

  const total = await Course.countDocuments(query);

  sendResponse(res, 200, courses, { total, page: Number(page), pages: Math.ceil(total / limit) });
});

// @desc    Get courses created by the logged-in artisan (any status)
// @route   GET /api/courses/mine
// @access  Private (artisan)
exports.getMyCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find({ artisan: req.user._id }).sort('-createdAt');
  sendResponse(res, 200, courses);
});

// @desc    Add a piece of student work to a course showcase
// @route   POST /api/courses/:id/student-work
// @access  Private (artisan - owner only)
exports.addStudentWork = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }
  if (course.artisan.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized');
  }

  const { studentName, student, imageUrl, caption } = req.body;
  course.studentWork.push({ studentName, student, imageUrl, caption });
  await course.save();
  sendResponse(res, 201, course.studentWork);
});

// @desc    Get list of students enrolled in one of the artisan's courses
// @route   GET /api/courses/:id/students
// @access  Private (artisan - owner only)
exports.getCourseStudents = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }
  if (course.artisan.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized');
  }
  const enrollments = await Enrollment.find({ course: course._id }).populate('student', 'name email avatar');
  sendResponse(res, 200, enrollments);
});
