const asyncHandler = require('express-async-handler');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const ArtisanProfile = require('../models/ArtisanProfile');
const sendResponse = require('../utils/sendResponse');

// @desc    Enroll the logged-in student in a course (mock payment settles instantly)
// @route   POST /api/enrollments/:courseId
// @access  Private (student)
exports.enrollInCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.courseId);
  if (!course || course.status !== 'published') {
    res.status(404);
    throw new Error('Course not found or not currently available');
  }

  const already = await Enrollment.findOne({ student: req.user._id, course: course._id });
  if (already) {
    res.status(400);
    throw new Error('You are already enrolled in this course');
  }

  if (course.enrolledCount >= course.maxStudents) {
    res.status(400);
    throw new Error('This course has reached its maximum number of students');
  }

  const amountPaid = course.discountPrice > 0 ? course.discountPrice : course.price;

  const enrollment = await Enrollment.create({
    student: req.user._id,
    course: course._id,
    artisan: course.artisan,
    amountPaid,
    paymentStatus: 'paid',
  });

  course.enrolledCount += 1;
  await course.save();

  await ArtisanProfile.findOneAndUpdate(
    { user: course.artisan },
    { $inc: { totalStudentsTaught: 1 } }
  );

  sendResponse(res, 201, enrollment);
});

// @desc    Get the logged-in student's enrolled courses
// @route   GET /api/enrollments/mine
// @access  Private (student)
exports.getMyEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ student: req.user._id })
    .populate({ path: 'course', populate: { path: 'artisan', select: 'name avatar' } })
    .sort('-createdAt');
  sendResponse(res, 200, enrollments);
});

// @desc    Update progress percentage / mark a session complete
// @route   PUT /api/enrollments/:id/progress
// @access  Private (student - owner only)
exports.updateProgress = asyncHandler(async (req, res) => {
  const enrollment = await Enrollment.findById(req.params.id);
  if (!enrollment) {
    res.status(404);
    throw new Error('Enrollment not found');
  }
  if (enrollment.student.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized');
  }

  const { progressPercent, completedSessionId } = req.body;
  if (progressPercent !== undefined) enrollment.progressPercent = progressPercent;
  if (completedSessionId) enrollment.completedSessions.addToSet(completedSessionId);
  if (enrollment.progressPercent >= 100) enrollment.status = 'completed';

  await enrollment.save();
  sendResponse(res, 200, enrollment);
});
