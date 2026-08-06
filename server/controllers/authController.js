const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const ArtisanProfile = require('../models/ArtisanProfile');
const sendResponse = require('../utils/sendResponse');

const buildAuthPayload = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  avatar: user.avatar,
  phone: user.phone,
  token: user.getSignedToken(),
});

// @desc    Register a new user (student, artisan, or customer -> stored as 'student' role by default)
// @route   POST /api/auth/register
// @access  Public
exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, role, phone, craftSpecialty } = req.body;

  const existing = await User.findOne({ email });
  if (existing) {
    res.status(400);
    throw new Error('An account with this email already exists');
  }

  const user = await User.create({
    name,
    email,
    password,
    phone,
    role: role === 'artisan' ? 'artisan' : 'student',
  });

  // If registering as artisan, auto-create a starter profile
  if (user.role === 'artisan') {
    await ArtisanProfile.create({
      user: user._id,
      craftSpecialty: craftSpecialty || 'Other',
    });
  }

  sendResponse(res, 201, buildAuthPayload(user));
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error('Please provide email and password');
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  sendResponse(res, 200, buildAuthPayload(user));
});

// @desc    Get logged in user profile
// @route   GET /api/auth/me
// @access  Private
exports.getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  sendResponse(res, 200, user);
});

// @desc    Update profile (name, phone, bio, avatar, location)
// @route   PUT /api/auth/me
// @access  Private
exports.updateMe = asyncHandler(async (req, res) => {
  const { name, phone, bio, avatar, address, city, state, lng, lat } = req.body;

  const user = await User.findById(req.user._id);
  if (name) user.name = name;
  if (phone) user.phone = phone;
  if (bio !== undefined) user.bio = bio;
  if (avatar) user.avatar = avatar;
  if (address) user.location.address = address;
  if (city) user.location.city = city;
  if (state) user.location.state = state;
  if (lng !== undefined && lat !== undefined) {
    user.location.coordinates = [Number(lng), Number(lat)];
  }

  await user.save();
  sendResponse(res, 200, user);
});
