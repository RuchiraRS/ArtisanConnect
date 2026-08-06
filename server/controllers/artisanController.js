const asyncHandler = require('express-async-handler');
const ArtisanProfile = require('../models/ArtisanProfile');
const User = require('../models/User');
const Course = require('../models/Course');
const Product = require('../models/Product');
const sendResponse = require('../utils/sendResponse');

// @desc    Create or update the logged-in artisan's profile
// @route   PUT /api/artisans/me
// @access  Private (artisan)
exports.upsertMyProfile = asyncHandler(async (req, res) => {
  const {
    craftSpecialty,
    tagline,
    experienceYears,
    story,
    portfolioImages,
    workshopAddress,
    socialLinks,
    languagesSpoken,
  } = req.body;

  let profile = await ArtisanProfile.findOne({ user: req.user._id });

  if (!profile) {
    profile = new ArtisanProfile({ user: req.user._id, craftSpecialty: craftSpecialty || 'Other' });
  }

  if (craftSpecialty) profile.craftSpecialty = craftSpecialty;
  if (tagline !== undefined) profile.tagline = tagline;
  if (experienceYears !== undefined) profile.experienceYears = experienceYears;
  if (story !== undefined) profile.story = story;
  if (portfolioImages) profile.portfolioImages = portfolioImages;
  if (workshopAddress !== undefined) profile.workshopAddress = workshopAddress;
  if (socialLinks) profile.socialLinks = { ...profile.socialLinks, ...socialLinks };
  if (languagesSpoken) profile.languagesSpoken = languagesSpoken;

  await profile.save();
  sendResponse(res, 200, profile);
});

// @desc    Get a single artisan's public profile (with their courses & products)
// @route   GET /api/artisans/:userId
// @access  Public
exports.getArtisanProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.userId).select('name email avatar bio phone location role');
  if (!user || user.role !== 'artisan') {
    res.status(404);
    throw new Error('Artisan not found');
  }

  const profile = await ArtisanProfile.findOne({ user: user._id });
  const courses = await Course.find({ artisan: user._id, status: 'published' }).sort('-createdAt');
  const products = await Product.find({ artisan: user._id, status: { $ne: 'archived' } }).sort('-createdAt');

  sendResponse(res, 200, { user, profile, courses, products });
});

// @desc    List / search artisans (by craft, city, or nearby coordinates)
// @route   GET /api/artisans
// @access  Public
exports.listArtisans = asyncHandler(async (req, res) => {
  const { craft, city, search, lng, lat, radiusKm = 25, page = 1, limit = 12 } = req.query;

  const userQuery = { role: 'artisan' };
  if (city) userQuery['location.city'] = new RegExp(city, 'i');
  if (search) userQuery.name = new RegExp(search, 'i');

  let userIds = null;

  // Nearby search using geospatial index on User.location
  if (lng && lat) {
    const nearbyUsers = await User.find({
      role: 'artisan',
      location: {
        $nearSphere: {
          $geometry: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
          $maxDistance: Number(radiusKm) * 1000,
        },
      },
    }).select('_id');
    userIds = nearbyUsers.map((u) => u._id);
    userQuery._id = { $in: userIds };
  }

  const profileQuery = {};
  if (craft) profileQuery.craftSpecialty = craft;

  const matchingProfiles = await ArtisanProfile.find(profileQuery).select('user');
  const profileUserIds = matchingProfiles.map((p) => p.user.toString());
  if (craft) {
    userQuery._id = userQuery._id
      ? { $in: userQuery._id.$in.filter((id) => profileUserIds.includes(id.toString())) }
      : { $in: profileUserIds };
  }

  const skip = (Number(page) - 1) * Number(limit);
  const users = await User.find(userQuery)
    .select('name avatar bio location createdAt')
    .skip(skip)
    .limit(Number(limit));

  const total = await User.countDocuments(userQuery);

  const enriched = await Promise.all(
    users.map(async (u) => {
      const profile = await ArtisanProfile.findOne({ user: u._id });
      return { user: u, profile };
    })
  );

  sendResponse(res, 200, enriched, { total, page: Number(page), pages: Math.ceil(total / limit) });
});
