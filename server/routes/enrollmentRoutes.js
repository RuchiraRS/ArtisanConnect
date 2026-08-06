const express = require('express');
const router = express.Router();
const { enrollInCourse, getMyEnrollments, updateProgress } = require('../controllers/enrollmentController');
const { protect, authorize } = require('../middleware/auth');

router.get('/mine', protect, getMyEnrollments);
router.post('/:courseId', protect, authorize('student'), enrollInCourse);
router.put('/:id/progress', protect, updateProgress);

module.exports = router;
