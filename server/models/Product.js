const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    artisan: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Pottery',
        'Textiles',
        'Jewellery',
        'Home Decor',
        'Wood Craft',
        'Paintings',
        'Leather Goods',
        'Bamboo & Cane',
        'Other',
      ],
    },
    images: [{ type: String }],
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, default: 0 },
    stock: { type: Number, required: true, min: 0, default: 1 },
    isHandmade: { type: Boolean, default: true },
    materials: [{ type: String }],
    dimensions: { type: String, default: '' },
    isCustomizable: { type: Boolean, default: false },

    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
    unitsSold: { type: Number, default: 0 },

    status: { type: String, enum: ['active', 'out_of_stock', 'archived'], default: 'active' },
  },
  { timestamps: true }
);

productSchema.index({ title: 'text', description: 'text', materials: 'text' });

module.exports = mongoose.model('Product', productSchema);
