const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  nameFa: { type: String, required: true },
  nameEn: { type: String, required: true },
  category: { type: String, required: true, enum: ['women', 'men', 'sets', 'tasbih'] },
  price: { type: Number, required: true, min: 0 },
  oldPrice: { type: Number, default: null, min: 0 },
  rating: { type: Number, default: 5, min: 1, max: 5 },
  badgeFa: { type: String, default: null },
  badgeEn: { type: String, default: null },
  descFa: { type: String, required: true },
  descEn: { type: String, required: true },
  imageUrl: { type: String, default: null },
  inStock: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
