const express = require('express');
const router = express.Router();
const { upsertMyProfile, getArtisanProfile, listArtisans } = require('../controllers/artisanController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', listArtisans);
router.put('/me', protect, authorize('artisan'), upsertMyProfile);
router.get('/:userId', getArtisanProfile);

module.exports = router;
