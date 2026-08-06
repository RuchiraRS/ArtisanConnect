const express = require('express');
const router = express.Router();
const { sendMessage, getThread, getInbox } = require('../controllers/messageController');
const { protect } = require('../middleware/auth');

router.post('/', protect, sendMessage);
router.get('/inbox', protect, getInbox);
router.get('/thread/:userId', protect, getThread);

module.exports = router;
