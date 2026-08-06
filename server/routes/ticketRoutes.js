const express = require('express');
const router = express.Router();
const {
  bookTicket,
  getMyTickets,
  getExhibitionTickets,
  checkInTicket,
} = require('../controllers/ticketController');
const { protect, authorize } = require('../middleware/auth');

router.get('/mine', protect, getMyTickets);
router.post('/:exhibitionId', protect, bookTicket);
router.get('/exhibition/:exhibitionId', protect, authorize('artisan', 'admin'), getExhibitionTickets);
router.put('/:id/check-in', protect, authorize('artisan', 'admin'), checkInTicket);

module.exports = router;
