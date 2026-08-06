const asyncHandler = require('express-async-handler');
const Exhibition = require('../models/Exhibition');
const sendResponse = require('../utils/sendResponse');

// @desc    Create an exhibition/carnival (artisan or admin as organizer)
// @route   POST /api/exhibitions
// @access  Private (artisan, admin)
exports.createExhibition = asyncHandler(async (req, res) => {
  const payload = { ...req.body, organizer: req.user._id };
  if (req.body.lng && req.body.lat) {
    payload.location = { type: 'Point', coordinates: [Number(req.body.lng), Number(req.body.lat)] };
  }
  const exhibition = await Exhibition.create(payload);
  sendResponse(res, 201, exhibition);
});

// @desc    Update an exhibition
// @route   PUT /api/exhibitions/:id
// @access  Private (organizer, admin)
exports.updateExhibition = asyncHandler(async (req, res) => {
  const exhibition = await Exhibition.findById(req.params.id);
  if (!exhibition) {
    res.status(404);
    throw new Error('Exhibition not found');
  }
  if (exhibition.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized');
  }
  Object.assign(exhibition, req.body);
  await exhibition.save();
  sendResponse(res, 200, exhibition);
});

// @desc    List / search / filter exhibitions (supports nearby search)
// @route   GET /api/exhibitions
// @access  Public
exports.listExhibitions = asyncHandler(async (req, res) => {
  const { category, status, lng, lat, radiusKm = 50, upcoming, page = 1, limit = 12 } = req.query;

  const query = {};
  if (category) query.category = category;
  if (status) query.status = status;
  if (upcoming === 'true') query.startDate = { $gte: new Date() };

  if (lng && lat) {
    query.location = {
      $nearSphere: {
        $geometry: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
        $maxDistance: Number(radiusKm) * 1000,
      },
    };
  }

  const skip = (Number(page) - 1) * Number(limit);
  const exhibitions = await Exhibition.find(query)
    .populate('organizer', 'name avatar')
    .sort(lng && lat ? undefined : 'startDate')
    .skip(skip)
    .limit(Number(limit));

  const total = await Exhibition.countDocuments(query);
  sendResponse(res, 200, exhibitions, { total, page: Number(page), pages: Math.ceil(total / limit) });
});

// @desc    Get single exhibition detail
// @route   GET /api/exhibitions/:id
// @access  Public
exports.getExhibition = asyncHandler(async (req, res) => {
  const exhibition = await Exhibition.findById(req.params.id)
    .populate('organizer', 'name avatar')
    .populate('participatingArtisans.artisan', 'name avatar bio');
  if (!exhibition) {
    res.status(404);
    throw new Error('Exhibition not found');
  }
  sendResponse(res, 200, exhibition);
});

// @desc    Artisan requests to participate/set up a stall in an exhibition
// @route   POST /api/exhibitions/:id/participate
// @access  Private (artisan)
exports.requestParticipation = asyncHandler(async (req, res) => {
  const exhibition = await Exhibition.findById(req.params.id);
  if (!exhibition) {
    res.status(404);
    throw new Error('Exhibition not found');
  }

  const alreadyRequested = exhibition.participatingArtisans.some(
    (p) => p.artisan.toString() === req.user._id.toString()
  );
  if (alreadyRequested) {
    res.status(400);
    throw new Error('You have already requested to participate in this exhibition');
  }

  exhibition.participatingArtisans.push({ artisan: req.user._id, stallNumber: req.body.stallNumber || '' });
  await exhibition.save();
  sendResponse(res, 201, exhibition.participatingArtisans);
});

// @desc    Organizer approves/rejects an artisan's participation request
// @route   PUT /api/exhibitions/:id/participate/:artisanId
// @access  Private (organizer, admin)
exports.reviewParticipation = asyncHandler(async (req, res) => {
  const exhibition = await Exhibition.findById(req.params.id);
  if (!exhibition) {
    res.status(404);
    throw new Error('Exhibition not found');
  }
  if (exhibition.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized');
  }

  const entry = exhibition.participatingArtisans.find(
    (p) => p.artisan.toString() === req.params.artisanId
  );
  if (!entry) {
    res.status(404);
    throw new Error('Participation request not found');
  }
  entry.status = req.body.status; // 'approved' | 'rejected'
  if (req.body.stallNumber) entry.stallNumber = req.body.stallNumber;

  await exhibition.save();
  sendResponse(res, 200, exhibition.participatingArtisans);
});

// @desc    Get exhibitions organized by (or open requests for) the logged-in artisan
// @route   GET /api/exhibitions/mine
// @access  Private (artisan)
exports.getMyExhibitions = asyncHandler(async (req, res) => {
  const organized = await Exhibition.find({ organizer: req.user._id }).sort('-createdAt');
  const participating = await Exhibition.find({ 'participatingArtisans.artisan': req.user._id }).sort('-createdAt');
  sendResponse(res, 200, { organized, participating });
});
