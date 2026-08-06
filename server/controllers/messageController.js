const asyncHandler = require('express-async-handler');
const Message = require('../models/Message');
const sendResponse = require('../utils/sendResponse');

// @desc    Send a message to another user (e.g. student asking artisan a question)
// @route   POST /api/messages
// @access  Private
exports.sendMessage = asyncHandler(async (req, res) => {
  const { receiver, course, content } = req.body;
  const message = await Message.create({ sender: req.user._id, receiver, course, content });
  sendResponse(res, 201, message);
});

// @desc    Get full conversation thread with another user
// @route   GET /api/messages/thread/:userId
// @access  Private
exports.getThread = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const messages = await Message.find({
    $or: [
      { sender: req.user._id, receiver: userId },
      { sender: userId, receiver: req.user._id },
    ],
  }).sort('createdAt');

  await Message.updateMany({ sender: userId, receiver: req.user._id, read: false }, { read: true });

  sendResponse(res, 200, messages);
});

// @desc    Get inbox - list of most recent message per conversation
// @route   GET /api/messages/inbox
// @access  Private
exports.getInbox = asyncHandler(async (req, res) => {
  const messages = await Message.find({
    $or: [{ sender: req.user._id }, { receiver: req.user._id }],
  })
    .sort('-createdAt')
    .populate('sender', 'name avatar')
    .populate('receiver', 'name avatar');

  const conversations = new Map();
  for (const m of messages) {
    const otherUser = m.sender._id.toString() === req.user._id.toString() ? m.receiver : m.sender;
    const key = otherUser._id.toString();
    if (!conversations.has(key)) {
      conversations.set(key, { user: otherUser, lastMessage: m });
    }
  }

  sendResponse(res, 200, Array.from(conversations.values()));
});
