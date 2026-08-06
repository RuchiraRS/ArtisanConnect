const express = require('express');
const router = express.Router();
const {
  createExhibition,
  updateExhibition,
  listExhibitions,
  getExhibition,
  requestParticipation,
  reviewParticipation,
  getMyExhibitions,
} = require('../controllers/exhibitionController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', listExhibitions);
router.get('/mine', protect, authorize('artisan', 'admin'), getMyExhibitions);
router.post('/', protect, authorize('artisan', 'admin'), createExhibition);
router.get('/:id', getExhibition);
router.put('/:id', protect, authorize('artisan', 'admin'), updateExhibition);
router.post('/:id/participate', protect, authorize('artisan'), requestParticipation);
router.put('/:id/participate/:artisanId', protect, authorize('artisan', 'admin'), reviewParticipation);

module.exports = router;
