const express = require('express');
const router = express.Router();
const {
  createCourse,
  updateCourse,
  deleteCourse,
  getCourse,
  listCourses,
  getMyCourses,
  addStudentWork,
  getCourseStudents,
} = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', listCourses);
router.get('/mine', protect, authorize('artisan'), getMyCourses);
router.post('/', protect, authorize('artisan'), createCourse);
router.get('/:id', getCourse);
router.put('/:id', protect, authorize('artisan', 'admin'), updateCourse);
router.delete('/:id', protect, authorize('artisan', 'admin'), deleteCourse);
router.post('/:id/student-work', protect, authorize('artisan'), addStudentWork);
router.get('/:id/students', protect, authorize('artisan'), getCourseStudents);

module.exports = router;
