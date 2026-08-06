const mongoose = require('mongoose');
const slugify = require('slugify');

const sessionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    isDemo: { type: Boolean, default: false }, // free demo/trial session
    scheduledAt: { type: Date },
    durationMinutes: { type: Number, default: 60 },
    videoUrl: { type: String, default: '' }, // recorded or live link
  },
  { _id: true }
);

const studentWorkSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    imageUrl: { type: String, required: true },
    caption: { type: String, default: '' },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const courseSchema = new mongoose.Schema(
  {
    artisan: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    description: { type: String, required: true },
    craftCategory: {
      type: String,
      required: true,
      enum: [
        'Pottery',
        'Weaving & Textiles',
        'Wood Carving',
        'Jewellery Making',
        'Painting',
        'Embroidery',
        'Metal Craft',
        'Leather Craft',
        'Bamboo & Cane',
        'Other',
      ],
    },
    thumbnail: { type: String, default: '' },
    demoVideoUrl: { type: String, default: '' }, // free intro/demo session

    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, default: 0 },
    durationWeeks: { type: Number, required: true },
    sessionsPerWeek: { type: Number, default: 1 },
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
    language: { type: String, default: 'English' },
    maxStudents: { type: Number, default: 30 },

    syllabus: [{ week: Number, topic: String, details: String }],
    sessions: [sessionSchema],
    studentWork: [studentWorkSchema],

    enrolledCount: { type: Number, default: 0 },
    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },

    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'draft' },
    tags: [{ type: String }],
  },
  { timestamps: true }
);

courseSchema.pre('validate', function (next) {
  if (this.title) {
    this.slug = slugify(`${this.title}-${Date.now()}`, { lower: true, strict: true });
  }
  next();
});

courseSchema.index({ title: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Course', courseSchema);
