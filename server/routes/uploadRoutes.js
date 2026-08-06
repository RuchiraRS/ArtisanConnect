const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { uploadFile, uploadMultiple } = require('../controllers/uploadController');
const { protect } = require('../middleware/auth');

router.post('/', protect, upload.single('file'), uploadFile);
router.post('/multiple', protect, upload.array('files', 10), uploadMultiple);

module.exports = router;
