const multer = require('multer');

// Files are held in memory only long enough to stream to Cloudinary — nothing is
// written to local disk, which also makes this safe to run on hosts with an
// ephemeral filesystem (Render, Railway, etc.)
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp|gif|mp4|mov|webm/;
  const ext = allowed.test(file.originalname.toLowerCase());
  const mime = /image|video/.test(file.mimetype);
  if (ext && mime) return cb(null, true);
  cb(new Error('Only image/video files (jpeg, jpg, png, webp, gif, mp4, mov, webm) are allowed'));
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: (Number(process.env.MAX_FILE_UPLOAD_MB) || 25) * 1024 * 1024 },
});

module.exports = upload;
