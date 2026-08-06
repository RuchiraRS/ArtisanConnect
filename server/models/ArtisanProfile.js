const mongoose = require('mongoose');

const artisanProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    craftSpecialty: { type: String, required: true }, // e.g. Pottery, Weaving, Wood Carving
    tagline: { type: String, default: '' },
    experienceYears: { type: Number, default: 0 },
    story: { type: String, default: '' }, // "my craft journey" narrative
    portfolioImages: [{ type: String }],
    workshopAddress: { type: String, default: '' },
    socialLinks: {
      instagram: { type: String, default: '' },
      facebook: { type: String, default: '' },
      website: { type: String, default: '' },
    },
    languagesSpoken: [{ type: String }],
    verifiedArtisan: { type: Boolean, default: false },

    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
    totalStudentsTaught: { type: Number, default: 0 },
    totalProductsSold: { type: Number, default: 0 },

    bankOrPayoutInfo: {
      accountName: { type: String, default: '' },
      upiId: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ArtisanProfile', artisanProfileSchema);
