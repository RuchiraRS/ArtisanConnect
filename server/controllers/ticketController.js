const asyncHandler = require('express-async-handler');
const Ticket = require('../models/Ticket');
const Exhibition = require('../models/Exhibition');
const sendResponse = require('../utils/sendResponse');

// @desc    Book tickets for an exhibition/carnival
// @route   POST /api/tickets/:exhibitionId
// @access  Private
exports.bookTicket = asyncHandler(async (req, res) => {
  const exhibition = await Exhibition.findById(req.params.exhibitionId);
  if (!exhibition) {
    res.status(404);
    throw new Error('Exhibition not found');
  }

  const quantity = Number(req.body.quantity) || 1;
  const availableSeats = exhibition.totalSeats - exhibition.bookedSeats;
  if (quantity > availableSeats) {
    res.status(400);
    throw new Error(`Only ${availableSeats} seats remaining for this event`);
  }

  const totalAmount = exhibition.ticketPrice * quantity;

  const ticket = await Ticket.create({
    exhibition: exhibition._id,
    buyer: req.user._id,
    quantity,
    totalAmount,
    paymentStatus: 'paid',
  });

  exhibition.bookedSeats += quantity;
  await exhibition.save();

  sendResponse(res, 201, ticket);
});

// @desc    Get logged-in user's booked tickets
// @route   GET /api/tickets/mine
// @access  Private
exports.getMyTickets = asyncHandler(async (req, res) => {
  const tickets = await Ticket.find({ buyer: req.user._id })
    .populate('exhibition', 'title venueName startDate endDate coverImage')
    .sort('-createdAt');
  sendResponse(res, 200, tickets);
});

// @desc    Get all tickets booked for an exhibition (organizer only)
// @route   GET /api/tickets/exhibition/:exhibitionId
// @access  Private (organizer, admin)
exports.getExhibitionTickets = asyncHandler(async (req, res) => {
  const exhibition = await Exhibition.findById(req.params.exhibitionId);
  if (!exhibition) {
    res.status(404);
    throw new Error('Exhibition not found');
  }
  if (exhibition.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized');
  }
  const tickets = await Ticket.find({ exhibition: exhibition._id }).populate('buyer', 'name email avatar');
  sendResponse(res, 200, tickets);
});

// @desc    Check in a ticket at the venue entrance
// @route   PUT /api/tickets/:id/check-in
// @access  Private (organizer, admin)
exports.checkInTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id).populate('exhibition');
  if (!ticket) {
    res.status(404);
    throw new Error('Ticket not found');
  }
  if (ticket.exhibition.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized');
  }
  ticket.checkedIn = true;
  await ticket.save();
  sendResponse(res, 200, ticket);
});
