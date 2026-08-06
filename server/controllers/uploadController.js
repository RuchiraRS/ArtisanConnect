const asyncHandler = require('express-async-handler');
const streamifier = require('streamifier');
const cloudinary = require('../config/cloudinary');

// Streams a single in-memory file buffer up to Cloudinary and resolves with its result
const streamUpload = (buffer, folder) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: `artisanconnect/${folder}`, resource_type: 'auto' }, // 'auto' handles images AND videos
      (error, result) => (result ? resolve(result) : reject(error))
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });

// @desc    Upload a single image/video (thumbnails, avatars, portfolio pieces, product photos)
// @route   POST /api/uploads?folder=courses|products|artisans|exhibitions|student-work
// @access  Private
exports.uploadFile = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('No file uploaded');
  }
  const folder = req.query.folder || 'misc';
  const result = await streamUpload(req.file.buffer, folder);
  res.status(201).json({
    success: true,
    url: result.secure_url,
    publicId: result.public_id,
    resourceType: result.resource_type, // 'image' or 'video'
  });
});

// @desc    Upload multiple images/videos in one request (e.g. product gallery, portfolio)
// @route   POST /api/uploads/multiple?folder=...
// @access  Private
exports.uploadMultiple = asyncHandler(async (req, res) => {
  if (!req.files || !req.files.length) {
    res.status(400);
    throw new Error('No files uploaded');
  }
  const folder = req.query.folder || 'misc';
  const results = await Promise.all(req.files.map((f) => streamUpload(f.buffer, folder)));
  res.status(201).json({
    success: true,
    files: results.map((r) => ({ url: r.secure_url, publicId: r.public_id, resourceType: r.resource_type })),
  });
});
