const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const ticketSchema = new mongoose.Schema(
  {
    exhibition: { type: mongoose.Schema.Types.ObjectId, ref: 'Exhibition', required: true },
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    quantity: { type: Number, required: true, min: 1 },
    totalAmount: { type: Number, required: true },
    ticketCode: { type: String, default: () => uuidv4().split('-')[0].toUpperCase() },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'paid' },
    checkedIn: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Ticket', ticketSchema);
