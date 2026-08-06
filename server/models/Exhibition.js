const mongoose = require('mongoose');

const exhibitionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, enum: ['Exhibition', 'Carnival', 'Craft Fair', 'Workshop Meetup'], default: 'Exhibition' },
    organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // artisan or admin
    coverImage: { type: String, default: '' },
    images: [{ type: String }],

    venueName: { type: String, required: true },
    address: { type: String, required: true },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] }, // [lng, lat]
    },

    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },

    ticketPrice: { type: Number, required: true, min: 0, default: 0 },
    totalSeats: { type: Number, required: true, default: 100 },
    bookedSeats: { type: Number, default: 0 },

    participatingArtisans: [
      {
        artisan: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        stallNumber: { type: String, default: '' },
        status: { type: String, enum: ['requested', 'approved', 'rejected'], default: 'requested' },
      },
    ],

    status: { type: String, enum: ['upcoming', 'ongoing', 'completed', 'cancelled'], default: 'upcoming' },
  },
  { timestamps: true }
);

exhibitionSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Exhibition', exhibitionSchema);
